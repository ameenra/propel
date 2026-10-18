from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from typing import Any

from mcp.server.transport_security import TransportSecuritySettings
from starlette.applications import Starlette
from starlette.routing import Route

from app.mcp.server import mcp_server


@asynccontextmanager
async def mcp_lifespan(_app: Any) -> AsyncIterator[None]:
    try:
        async with mcp_server.session_manager.run():
            yield
    finally:
        # StreamableHTTPSessionManager does not reset _has_started on exit.
        # Resetting it allows test suites with multiple TestClient contexts to re-enter cleanly.
        if hasattr(mcp_server, "session_manager") and mcp_server.session_manager:
            mcp_server.session_manager._has_started = False


def get_mcp_app() -> Starlette:
    """
    Returns a unified Starlette ASGI application supporting both:
    1. Server-Sent Events (SSE) on GET /sse and POST /messages (for Claude Desktop / CLI)
    2. Streamable HTTP on POST / and POST /sse (for Gemini and modern StreamableHTTP clients)
    """
    security = TransportSecuritySettings(enable_dns_rebinding_protection=False)
    sse_app = mcp_server.sse_app(transport_security=security)
    streamable_app = mcp_server.streamable_http_app(
        streamable_http_path="/", transport_security=security
    )

    streamable_endpoint = streamable_app.routes[0].endpoint

    combined_routes = [
        # Allow POST on /sse for StreamableHTTP clients (like Gemini) that submit the /sse URL
        Route("/sse", endpoint=streamable_endpoint, methods=["POST"]),
        # SSE GET stream and message endpoint
        *sse_app.routes,
        # Streamable HTTP root endpoint
        Route("/", endpoint=streamable_endpoint, methods=["GET", "POST", "DELETE"]),
    ]

    return Starlette(
        routes=combined_routes,
        lifespan=mcp_lifespan,
    )


# Backward compatibility alias
get_mcp_sse_app = get_mcp_app

__all__ = ["get_mcp_app", "get_mcp_sse_app", "mcp_lifespan", "mcp_server"]
