from pathlib import Path
from typing import Any

import sentry_sdk
from fastapi import FastAPI
from fastapi.routing import APIRoute
from starlette.middleware.cors import CORSMiddleware

from app.api.main import api_router
from app.core.config import settings
from app.mcp import get_mcp_app, mcp_lifespan

FRONTEND_DIR = Path(__file__).parent / "frontend"


def custom_generate_unique_id(route: APIRoute) -> str:
    tag = route.tags[0] if route.tags else "default"
    return f"{tag}-{route.name}"


if settings.SENTRY_DSN and settings.FASTAPI_ENV != "development":
    sentry_sdk.init(dsn=str(settings.SENTRY_DSN), enable_tracing=True)

mcp_app = get_mcp_app()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    generate_unique_id_function=custom_generate_unique_id,
    lifespan=mcp_lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_HOST],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/.well-known/oauth-protected-resource", tags=["mcp"])
@app.get("/.well-known/oauth-protected-resource/{resource_path:path}", tags=["mcp"])
def oauth_protected_resource() -> dict[str, Any]:
    """RFC 9728 OAuth 2.0 Protected Resource Metadata for Gemini and MCP clients."""
    return {
        "resource": str(settings.FRONTEND_HOST),
        "authorization_servers": [f"{settings.API_V1_STR}/login/access-token"],
        "scopes_supported": ["read", "write"],
    }


# Mount Model Context Protocol (MCP) endpoints for AI automations, Claude Desktop, and Gemini
app.mount(f"{settings.API_V1_STR}/mcp", mcp_app)
app.mount("/mcp", mcp_app)

app.include_router(api_router, prefix=settings.API_V1_STR)
app.frontend("/", directory=FRONTEND_DIR)
