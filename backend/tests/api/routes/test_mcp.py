import json
import uuid
from datetime import timedelta

import pytest
from fastapi.testclient import TestClient
from mcp.server.mcpserver.exceptions import ToolError
from sqlmodel import Session

from app.core import security
from app.core.config import settings
from app.mcp.db import set_mcp_session_override
from app.mcp.formatter import (
    get_pipeline_stats_dict,
    parse_role_and_notes,
)
from app.mcp.server import mcp_server
from app.models import ApplicationStage, JobApplication
from tests.conftest import test_engine
from tests.utils.jobapplication import create_random_jobapplication
from tests.utils.user import create_random_user


@pytest.fixture(autouse=True)
def setup_mcp_test_db():
    def override():
        with Session(test_engine) as session:
            yield session

    set_mcp_session_override(override)
    yield
    set_mcp_session_override(None)


class MockRequestContext:
    """Mock request context simulating HTTP headers for MCP Context."""

    def __init__(
        self,
        headers: dict[str, str] | None = None,
        query_params: dict[str, str] | None = None,
    ):
        class MockReq:
            def __init__(self, h: dict[str, str] | None, q: dict[str, str] | None):
                self.headers = h or {}
                self.query_params = q or {}

        self.request = MockReq(headers, query_params)


class MockMCPContext:
    def __init__(
        self,
        headers: dict[str, str] | None = None,
        query_params: dict[str, str] | None = None,
    ):
        self.request_context = MockRequestContext(headers, query_params)
        self.headers = headers or {}


def make_user_token(user_id: uuid.UUID) -> str:
    """Generate a valid JWT bearer token for the given user."""
    return security.create_access_token(
        user_id, expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )


def test_parse_role_and_notes():
    # Format with Role: prefix
    desc = "Role: Senior Backend Engineer\nLooking forward to the system design round."
    role, notes = parse_role_and_notes(desc)
    assert role == "Senior Backend Engineer"
    assert "system design" in notes

    # Empty description
    role, notes = parse_role_and_notes(None)
    assert role == "Software Engineering"
    assert notes == ""

    # Short single line
    role, notes = parse_role_and_notes("Tech Lead")
    assert role == "Tech Lead"


def test_get_pipeline_stats_dict(db: Session):
    user = create_random_user(db)
    create_random_jobapplication(db, owner_id=user.id, stage=ApplicationStage.waiting)
    create_random_jobapplication(
        db, owner_id=user.id, stage=ApplicationStage.interviewed
    )
    create_random_jobapplication(db, owner_id=user.id, stage=ApplicationStage.rejected)

    from sqlmodel import select

    statement = select(JobApplication).where(JobApplication.owner_id == user.id)
    apps = list(db.exec(statement).all())
    stats = get_pipeline_stats_dict(apps)

    assert stats["total_applications"] == 3
    assert stats["stages"]["Waiting"] == 1
    assert stats["stages"]["Interviewed"] == 1
    assert stats["stages"]["Rejected"] == 1
    assert stats["active_pipeline_count"] == 2
    assert stats["interview_conversion_rate_percent"] == 33.3


@pytest.mark.anyio
async def test_mcp_get_applications_table_empty(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    result = await mcp_server.call_tool("get_applications_table", {}, context=ctx)
    text = result.content[0].text
    assert "Job Applications Pipeline (0)" in text
    assert "No job applications found matching your criteria" in text


@pytest.mark.anyio
async def test_mcp_create_and_table_rendering(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    # Create application
    create_res = await mcp_server.call_tool(
        "create_application",
        {
            "company_name": "Anthropic AI",
            "stage": "Interviewed",
            "salary": "$230,000",
            "role": "Staff Platform Engineer",
            "notes": "Met with hiring manager. Great culture fit.",
        },
        context=ctx,
    )
    assert not create_res.is_error
    assert "Application Created Successfully" in create_res.content[0].text
    assert "Anthropic AI" in create_res.content[0].text

    # Verify rendered table
    table_res = await mcp_server.call_tool("get_applications_table", {}, context=ctx)
    table_text = table_res.content[0].text

    assert "Anthropic AI" in table_text
    assert "Staff Platform Engineer" in table_text
    assert "💬 Interviewed" in table_text
    assert "$230,000" in table_text
    assert "Pipeline Status:" in table_text


@pytest.mark.anyio
async def test_mcp_stage_filtering_and_search(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    # Create 3 apps
    await mcp_server.call_tool(
        "create_application",
        {"company_name": "Google", "stage": "Waiting", "salary": "$190k"},
        context=ctx,
    )
    await mcp_server.call_tool(
        "create_application",
        {"company_name": "Stripe", "stage": "Scheduled", "salary": "$220k"},
        context=ctx,
    )
    await mcp_server.call_tool(
        "create_application",
        {"company_name": "OpenAI", "stage": "Interviewed", "salary": "$250k"},
        context=ctx,
    )

    # Filter by Scheduled
    sched_res = await mcp_server.call_tool(
        "get_applications_table", {"stage": "Scheduled"}, context=ctx
    )
    sched_text = sched_res.content[0].text
    assert "Stripe" in sched_text
    assert "Google" not in sched_text
    assert "OpenAI" not in sched_text

    # Search by Company name
    search_res = await mcp_server.call_tool(
        "get_applications_table", {"search": "Google"}, context=ctx
    )
    search_text = search_res.content[0].text
    assert "Google" in search_text
    assert "Stripe" not in search_text


@pytest.mark.anyio
async def test_mcp_list_applications_json(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    await mcp_server.call_tool(
        "create_application",
        {"company_name": "Linear", "stage": "Waiting", "salary": "$170k"},
        context=ctx,
    )

    json_res = await mcp_server.call_tool(
        "list_applications", {"format": "json"}, context=ctx
    )
    payload = json.loads(json_res.content[0].text)
    assert payload["count"] == 1
    assert payload["data"][0]["company_name"] == "Linear"
    assert payload["data"][0]["salary"] == "$170k"


@pytest.mark.anyio
async def test_mcp_get_application_detail(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    app = create_random_jobapplication(
        db, owner_id=user.id, stage=ApplicationStage.scheduled
    )

    # Get by ID
    res_id = await mcp_server.call_tool(
        "get_application", {"id": str(app.id)}, context=ctx
    )
    assert app.company_name in res_id.content[0].text
    assert str(app.id) in res_id.content[0].text

    # Get by company name
    res_name = await mcp_server.call_tool(
        "get_application", {"company_name": app.company_name}, context=ctx
    )
    assert app.company_name in res_name.content[0].text


@pytest.mark.anyio
async def test_mcp_update_application(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    app = create_random_jobapplication(
        db, owner_id=user.id, stage=ApplicationStage.waiting
    )

    # Update stage, salary, role
    update_res = await mcp_server.call_tool(
        "update_application",
        {
            "id": str(app.id),
            "stage": "Accepted",
            "salary": "$250k",
            "role": "Principal Engineer",
            "notes": "Offer letter signed!",
        },
        context=ctx,
    )
    assert "Application Updated Successfully" in update_res.content[0].text
    assert "🎉 Accepted" in update_res.content[0].text
    assert "$250k" in update_res.content[0].text

    db.refresh(app)
    assert app.stage == ApplicationStage.accepted
    assert app.salary == "$250k"
    assert "Principal Engineer" in (app.description or "")


@pytest.mark.anyio
async def test_mcp_delete_application(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    app = create_random_jobapplication(db, owner_id=user.id)
    app_id = str(app.id)
    target_uuid = app.id

    del_res = await mcp_server.call_tool(
        "delete_application", {"id": app_id}, context=ctx
    )
    assert "permanently deleted" in del_res.content[0].text

    db.expire_all()
    assert db.get(JobApplication, target_uuid) is None


@pytest.mark.anyio
async def test_mcp_user_isolation(db: Session):
    user_a = create_random_user(db)
    user_b = create_random_user(db)

    token_b = make_user_token(user_b.id)
    ctx_b = MockMCPContext(headers={"Authorization": f"Bearer {token_b}"})

    app_a = create_random_jobapplication(db, owner_id=user_a.id)

    # User B tries to view User A's application
    with pytest.raises(ToolError, match="Permission denied"):
        await mcp_server.call_tool(
            "get_application", {"id": str(app_a.id)}, context=ctx_b
        )

    # User B tries to update User A's application
    with pytest.raises(ToolError, match="Permission denied"):
        await mcp_server.call_tool(
            "update_application",
            {"id": str(app_a.id), "salary": "$999k"},
            context=ctx_b,
        )

    # User B tries to delete User A's application
    with pytest.raises(ToolError, match="Permission denied"):
        await mcp_server.call_tool(
            "delete_application", {"id": str(app_a.id)}, context=ctx_b
        )


@pytest.mark.anyio
async def test_mcp_auth_via_query_params(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    # Simulate ?token= query param from SSE connection
    ctx = MockMCPContext(query_params={"token": token})

    result = await mcp_server.call_tool("get_applications_table", {}, context=ctx)
    assert not result.is_error
    assert "Job Applications Pipeline" in result.content[0].text


@pytest.mark.anyio
async def test_mcp_auth_via_env_email(db: Session, monkeypatch: pytest.MonkeyPatch):
    user = create_random_user(db)
    monkeypatch.setenv("PROPEL_USER_EMAIL", user.email)
    ctx = MockMCPContext()  # No headers or query params

    result = await mcp_server.call_tool("get_applications_table", {}, context=ctx)
    assert not result.is_error
    assert "Job Applications Pipeline" in result.content[0].text


@pytest.mark.anyio
async def test_mcp_pipeline_stats(db: Session):
    user = create_random_user(db)
    token = make_user_token(user.id)
    ctx = MockMCPContext(headers={"Authorization": f"Bearer {token}"})

    await mcp_server.call_tool(
        "create_application",
        {"company_name": "Google", "stage": "Waiting"},
        context=ctx,
    )
    await mcp_server.call_tool(
        "create_application",
        {"company_name": "Meta", "stage": "Interviewed"},
        context=ctx,
    )

    stats_res = await mcp_server.call_tool("get_pipeline_stats", {}, context=ctx)
    text = stats_res.content[0].text
    assert "Career Pipeline Scoreboard" in text
    assert "**Total Applications**: 2" in text
    assert "⏳ **Waiting**: 1" in text
    assert "💬 **Interviewed**: 1" in text


@pytest.mark.anyio
async def test_mcp_prompts():
    prompts = await mcp_server.list_prompts()
    prompt_names = [p.name for p in prompts]
    assert "summarize_pipeline" in prompt_names

    p = await mcp_server.get_prompt("summarize_pipeline")
    assert len(p.messages) > 0
    assert "get_applications_table" in p.messages[0].content.text


def test_mcp_fastapi_mount(client: TestClient):
    # Verify both /api/v1/mcp and /mcp routes are mounted in FastAPI
    mounted_paths = [getattr(route, "path", "") for route in client.app.routes]
    assert "/api/v1/mcp" in mounted_paths
    assert "/mcp" in mounted_paths

    # Verify RFC 9728 OAuth discovery endpoint returns 200
    res_oauth = client.get("/.well-known/oauth-protected-resource")
    assert res_oauth.status_code == 200
    assert "authorization_servers" in res_oauth.json()

    # Verify sending POST to /messages with an invalid session returns 404 or 400 immediately
    res = client.post("/api/v1/mcp/messages/?session_id=invalid")
    assert res.status_code in (400, 404)

    # Verify Streamable HTTP initialize POST works on both /api/v1/mcp/sse and /api/v1/mcp/
    init_payload = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "initialize",
        "params": {
            "protocolVersion": "2024-11-05",
            "capabilities": {},
            "clientInfo": {"name": "gemini-tester", "version": "1.0"},
        },
    }
    res_post_sse = client.post("/api/v1/mcp/sse", json=init_payload)
    assert res_post_sse.status_code == 200

    res_post_root = client.post("/api/v1/mcp/", json=init_payload)
    assert res_post_root.status_code == 200
