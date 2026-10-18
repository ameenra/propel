import json
import uuid
from typing import Any

from mcp.server.mcpserver import Context, MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from sqlmodel import col, select

from app.mcp.auth import resolve_mcp_user
from app.mcp.db import get_mcp_session
from app.mcp.formatter import (
    format_applications_table,
    format_single_application_detail,
    get_pipeline_stats_dict,
    parse_role_and_notes,
)
from app.models import ApplicationStage, JobApplication, User

mcp_server = MCPServer(
    name="Propel Applications",
    instructions=(
        "You are connected to Propel, a modern job application tracker and career pipeline engine. "
        "Use these tools to inspect, create, update, and manage job applications. "
        "Whenever users ask to see or list their applications, use get_applications_table or "
        "list_applications(format='table') to present a clean, organized table."
    ),
)


def _match_stage(stage_str: str | None) -> ApplicationStage | None:
    """Safely match a stage string to ApplicationStage enum."""
    if not stage_str or stage_str.strip().lower() in ("all", "*"):
        return None
    cleaned = stage_str.strip().lower()
    for s in ApplicationStage:
        if s.value.lower() == cleaned:
            return s
    # Default fallback if unrecognized
    return None


def _get_user_applications_query(
    user: User, stage_enum: ApplicationStage | None = None
) -> Any:
    """Build the base select statement scoped to the user."""
    statement = select(JobApplication)
    if not user.is_superuser:
        statement = statement.where(JobApplication.owner_id == user.id)

    if stage_enum is not None:
        statement = statement.where(JobApplication.stage == stage_enum)

    return statement


@mcp_server.tool()
def get_applications_table(
    stage: str | None = None,
    search: str | None = None,
    limit: int = 50,
    sort_by: str = "created_at",
    sort_order: str = "desc",
    ctx: Context | None = None,
) -> str:
    """
    Retrieve job applications formatted as a clean, aligned Markdown table with pipeline statistics.
    Ideal for displaying the current state of a user's job pipeline.

    Args:
        stage: Optional filter by stage (Waiting, Scheduled, Interviewed, Accepted, Rejected, or All).
        search: Optional search text to filter by company name, role, or description.
        limit: Maximum number of applications to return (default: 50).
        sort_by: Field to sort by: 'created_at', 'company_name', 'stage', or 'salary'.
        sort_order: Sort direction: 'desc' or 'asc'.
    """
    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)
        stage_enum = _match_stage(stage)

        statement = _get_user_applications_query(user, stage_enum)

        # Apply sorting
        order_col: Any
        if sort_by == "company_name":
            order_col = col(JobApplication.company_name)
        elif sort_by == "stage":
            order_col = col(JobApplication.stage)
        elif sort_by == "salary":
            order_col = col(JobApplication.salary)
        else:
            order_col = col(JobApplication.created_at)

        statement = statement.order_by(
            order_col.asc() if sort_order.lower() == "asc" else order_col.desc()
        )

        all_apps = list(session.exec(statement).all())

        # Filter by search string in python if provided
        if search and search.strip():
            query = search.strip().lower()
            all_apps = [
                app
                for app in all_apps
                if query in app.company_name.lower()
                or (app.description and query in app.description.lower())
                or (app.salary and query in app.salary.lower())
            ]

        # Apply limit
        apps = all_apps[:limit]
        title = (
            f"{stage_enum.value} Applications"
            if stage_enum
            else "Job Applications Pipeline"
        )
        return format_applications_table(apps, title=title, include_stats=True)


@mcp_server.tool()
def list_applications(
    stage: str | None = None,
    search: str | None = None,
    limit: int = 50,
    offset: int = 0,
    format: str = "table",
    ctx: Context | None = None,
) -> str:
    """
    List job applications with optional stage filtering and search query.

    Args:
        stage: Filter by stage (Waiting, Scheduled, Interviewed, Accepted, Rejected).
        search: Case-insensitive search query matching company name, role, or description.
        limit: Max applications to retrieve (default: 50).
        offset: Number of applications to skip for pagination (default: 0).
        format: Output format ('table' for clean Markdown table, 'json' for raw structured JSON).
    """
    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)
        stage_enum = _match_stage(stage)

        statement = _get_user_applications_query(user, stage_enum)
        statement = statement.order_by(col(JobApplication.created_at).desc())

        all_apps = list(session.exec(statement).all())

        if search and search.strip():
            query = search.strip().lower()
            all_apps = [
                app
                for app in all_apps
                if query in app.company_name.lower()
                or (app.description and query in app.description.lower())
                or (app.salary and query in app.salary.lower())
            ]

        paginated = all_apps[offset : offset + limit]

        if format.lower() == "json":
            data = [
                {
                    "id": str(app.id),
                    "company_name": app.company_name,
                    "stage": app.stage.value
                    if hasattr(app.stage, "value")
                    else str(app.stage),
                    "salary": app.salary,
                    "role": parse_role_and_notes(app.description)[0],
                    "notes": parse_role_and_notes(app.description)[1],
                    "created_at": app.created_at.isoformat()
                    if app.created_at
                    else None,
                }
                for app in paginated
            ]
            return json.dumps(
                {
                    "count": len(all_apps),
                    "limit": limit,
                    "offset": offset,
                    "data": data,
                },
                indent=2,
            )

        return format_applications_table(paginated, include_stats=True)


@mcp_server.tool()
def get_application(
    id: str | None = None,
    company_name: str | None = None,
    ctx: Context | None = None,
) -> str:
    """
    Get full details of a specific job application by its UUID or company name.

    Args:
        id: The UUID of the job application.
        company_name: Exact or partial company name (used if id is omitted).
    """
    if not id and not company_name:
        raise ToolError(
            "Must provide either 'id' or 'company_name' to locate an application."
        )

    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)
        app: JobApplication | None = None

        if id:
            try:
                app_uuid = uuid.UUID(id.strip())
            except ValueError as exc:
                raise ToolError(f"Invalid UUID format for id: '{id}'") from exc
            app = session.get(JobApplication, app_uuid)
            if not app:
                raise ToolError(f"Job application with ID '{id}' not found.")
            if not user.is_superuser and app.owner_id != user.id:
                raise ToolError(
                    "Permission denied: You do not have access to this application."
                )
        elif company_name:
            statement = _get_user_applications_query(user)
            statement = statement.where(
                col(JobApplication.company_name).ilike(f"%{company_name.strip()}%")
            ).order_by(col(JobApplication.created_at).desc())
            app = session.exec(statement).first()
            if not app:
                raise ToolError(
                    f"No application found matching company name '{company_name}'."
                )

        assert app is not None
        return format_single_application_detail(app)


@mcp_server.tool()
def create_application(
    company_name: str,
    stage: str = "Waiting",
    salary: str | None = None,
    role: str | None = None,
    notes: str | None = None,
    description: str | None = None,
    ctx: Context | None = None,
) -> str:
    """
    Add a new job application to the pipeline.

    Args:
        company_name: Name of the company (e.g. 'Google', 'Anthropic', 'Stripe').
        stage: Application stage: 'Waiting', 'Scheduled', 'Interviewed', 'Accepted', or 'Rejected'.
        salary: Target compensation or range (e.g. '$180,000' or '$160k - $200k').
        role: Job title (e.g. 'Senior Backend Engineer', 'Staff Product Manager').
        notes: Context, recruiter notes, interview dates, or job description link.
        description: Full description string (if provided, overrides role + notes composition).
    """
    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)

        stage_enum = _match_stage(stage) or ApplicationStage.waiting

        final_description = description
        if not final_description:
            if role and notes:
                final_description = f"Role: {role.strip()}\n{notes.strip()}"
            elif role:
                final_description = f"Role: {role.strip()}"
            elif notes:
                final_description = notes.strip()

        new_app = JobApplication(
            company_name=company_name.strip(),
            stage=stage_enum,
            salary=salary.strip() if salary else None,
            description=final_description,
            owner_id=user.id,
        )

        session.add(new_app)
        session.commit()
        session.refresh(new_app)

        row_table = format_applications_table(
            [new_app], title="New Application Created", include_stats=False
        )
        return f"✅ **Application Created Successfully!**\n\n{row_table}"


@mcp_server.tool()
def update_application(
    id: str,
    company_name: str | None = None,
    stage: str | None = None,
    salary: str | None = None,
    role: str | None = None,
    notes: str | None = None,
    description: str | None = None,
    ctx: Context | None = None,
) -> str:
    """
    Update fields of an existing job application.

    Args:
        id: The UUID of the job application to update.
        company_name: Updated company name.
        stage: Updated stage ('Waiting', 'Scheduled', 'Interviewed', 'Accepted', 'Rejected').
        salary: Updated target salary.
        role: Updated job title / role.
        notes: Updated interview or recruiter notes.
        description: Updated full description.
    """
    try:
        app_uuid = uuid.UUID(id.strip())
    except ValueError as exc:
        raise ToolError(f"Invalid UUID format: '{id}'") from exc

    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)
        app = session.get(JobApplication, app_uuid)

        if not app:
            raise ToolError(f"Job application with ID '{id}' not found.")
        if not user.is_superuser and app.owner_id != user.id:
            raise ToolError(
                "Permission denied: You do not have access to this application."
            )

        if company_name is not None and company_name.strip():
            app.company_name = company_name.strip()

        if stage is not None:
            stage_enum = _match_stage(stage)
            if stage_enum is not None:
                app.stage = stage_enum

        if salary is not None:
            app.salary = salary.strip() if salary.strip() else None

        if description is not None:
            app.description = description
        elif role is not None or notes is not None:
            curr_role, curr_notes = parse_role_and_notes(app.description)
            new_role = role.strip() if role is not None else curr_role
            new_notes = notes.strip() if notes is not None else curr_notes

            if new_role and new_notes:
                app.description = f"Role: {new_role}\n{new_notes}"
            elif new_role:
                app.description = f"Role: {new_role}"
            elif new_notes:
                app.description = new_notes

        session.add(app)
        session.commit()
        session.refresh(app)

        detail = format_single_application_detail(app)
        return f"✅ **Application Updated Successfully!**\n\n{detail}"


@mcp_server.tool()
def delete_application(
    id: str,
    ctx: Context | None = None,
) -> str:
    """
    Permanently delete a job application by its UUID.

    Args:
        id: The UUID of the job application to remove.
    """
    try:
        app_uuid = uuid.UUID(id.strip())
    except ValueError as exc:
        raise ToolError(f"Invalid UUID format: '{id}'") from exc

    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)
        app = session.get(JobApplication, app_uuid)

        if not app:
            raise ToolError(f"Job application with ID '{id}' not found.")
        if not user.is_superuser and app.owner_id != user.id:
            raise ToolError(
                "Permission denied: You do not have access to this application."
            )

        company_name = app.company_name
        session.delete(app)
        session.commit()

        return f"🗑️ Job application for **{company_name}** (`{id}`) has been permanently deleted."


@mcp_server.tool()
def get_pipeline_stats(ctx: Context | None = None) -> str:
    """
    Get pipeline metrics, stage distribution, and conversion rates.
    """
    with get_mcp_session() as session:
        user = resolve_mcp_user(session, ctx)
        statement = _get_user_applications_query(user)
        apps = list(session.exec(statement).all())
        stats = get_pipeline_stats_dict(apps)

        st = stats["stages"]
        lines = [
            "### 📈 Career Pipeline Scoreboard",
            f"- **Total Applications**: {stats['total_applications']}",
            f"- **Active Pipeline (Non-Rejected)**: {stats['active_pipeline_count']}",
            f"- **Interview Conversion Rate**: {stats['interview_conversion_rate_percent']}%",
            "",
            "#### Stage Breakdown",
            f"- ⏳ **Waiting**: {st[ApplicationStage.waiting.value]}",
            f"- 📅 **Scheduled**: {st[ApplicationStage.scheduled.value]}",
            f"- 💬 **Interviewed**: {st[ApplicationStage.interviewed.value]}",
            f"- 🎉 **Accepted**: {st[ApplicationStage.accepted.value]}",
            f"- ❌ **Rejected**: {st[ApplicationStage.rejected.value]}",
        ]
        return "\n".join(lines)


# ---------------------------------------------------------------------------
# MCP Resources & Prompts
# ---------------------------------------------------------------------------


@mcp_server.resource("applications://table")
def resource_applications_table() -> str:
    """Live Markdown table of current job applications."""
    with get_mcp_session() as session:
        user = resolve_mcp_user(session)
        statement = _get_user_applications_query(user).order_by(
            col(JobApplication.created_at).desc()
        )
        apps = list(session.exec(statement).all())
        return format_applications_table(apps, title="Live Applications Pipeline")


@mcp_server.resource("applications://summary")
def resource_applications_summary() -> str:
    """Pipeline statistics summary in JSON format."""
    with get_mcp_session() as session:
        user = resolve_mcp_user(session)
        statement = _get_user_applications_query(user)
        apps = list(session.exec(statement).all())
        return json.dumps(get_pipeline_stats_dict(apps), indent=2)


@mcp_server.prompt()
def summarize_pipeline() -> str:
    """Prompt Claude to review the active job pipeline and recommend next actions."""
    return (
        "Please inspect my current job applications using `get_applications_table` and `get_pipeline_stats`. "
        "Summarize the active pipeline, identify which applications require follow-ups, "
        "and provide strategic recommendations for interview preparation and negotiation leverage."
    )
