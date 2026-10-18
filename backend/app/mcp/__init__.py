from mcp.server.transport_security import TransportSecuritySettings
from starlette.applications import Starlette

from app.mcp.server import mcp_server


def get_mcp_sse_app() -> Starlette:
    """
    Returns a configured Starlette ASGI application for MCP over Server-Sent Events (SSE).
    Configured with DNS rebinding protection disabled so it can safely run behind reverse proxies,
    Docker Compose, Cloud Run, and test suites.
    """
    security = TransportSecuritySettings(enable_dns_rebinding_protection=False)
    return mcp_server.sse_app(transport_security=security)


__all__ = ["get_mcp_sse_app", "mcp_server"]
