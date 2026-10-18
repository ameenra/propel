"""
CLI entrypoint to run the Propel MCP Server via stdio for Claude Desktop or Claude Code.

Usage:
    python -m app.mcp
    uv run python -m app.mcp

Environment variables:
    PROPEL_USER_EMAIL: Email of user to scope application queries to (defaults to FIRST_SUPERUSER).
    PROPEL_AUTH_TOKEN: Optional JWT access token.
"""

from app.mcp.server import mcp_server


def main() -> None:
    mcp_server.run(transport="stdio")


if __name__ == "__main__":
    main()
