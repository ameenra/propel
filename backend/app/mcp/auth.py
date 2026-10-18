import os
import uuid
from collections.abc import Mapping

import jwt
from jwt.exceptions import InvalidTokenError
from mcp.server.mcpserver.exceptions import ToolError
from pydantic import ValidationError
from sqlmodel import Session, select

from app.core import security
from app.core.config import settings
from app.models import TokenPayload, User


def get_request_info_safely(
    ctx: object | None,
) -> tuple[Mapping[str, str] | None, Mapping[str, str] | None]:
    """
    Safely extract headers and query_params from MCP Context.
    Avoids exceptions when running in stdio mode or outside a web request.
    """
    if ctx is None:
        return None, None

    headers: Mapping[str, str] | None = None
    query_params: Mapping[str, str] | None = None

    try:
        # ctx.request_context may raise ValueError if not in a web request
        req_ctx = getattr(ctx, "request_context", None)
        if req_ctx:
            req = getattr(req_ctx, "request", None)
            if req:
                headers = getattr(req, "headers", None)
                query_params = getattr(req, "query_params", None)
    except ValueError, AttributeError:
        pass

    # If headers not resolved yet, try ctx.headers
    if headers is None:
        try:
            headers = getattr(ctx, "headers", None)
        except ValueError, AttributeError:
            headers = None

    return headers, query_params


def extract_token_from_request(
    headers: Mapping[str, str] | None,
    query_params: Mapping[str, str] | None,
) -> str | None:
    """Extract bearer or query token from request headers or URL query parameters."""
    if headers:
        # Check standard Authorization header (case-insensitive mapping)
        auth = headers.get("authorization") or headers.get("Authorization")
        if auth and auth.lower().startswith("bearer "):
            return auth[7:].strip()

        # Check alternative token headers
        x_token = headers.get("x-token") or headers.get("X-Token")
        if x_token:
            return x_token.strip()

    if query_params:
        # Commonly used in SSE connections
        token_param = query_params.get("token") or query_params.get("access_token")
        if token_param:
            return token_param.strip()

    return None


def resolve_mcp_user(session: Session, ctx: object | None = None) -> User:
    """
    Resolve the active User for an MCP tool execution.

    Resolution order:
    1. Authorization Bearer Token from HTTP headers (ctx.headers)
    2. Token from URL query parameters (e.g. ?token=...)
    3. PROPEL_AUTH_TOKEN environment variable (for local CLI / scripts)
    4. PROPEL_USER_EMAIL environment variable (for local stdio Claude Desktop)
    5. Fallback to settings.FIRST_SUPERUSER for local dev/stdio

    Raises ValueError if authentication fails or user is not found/active.
    """
    headers, query_params = get_request_info_safely(ctx)
    token = extract_token_from_request(headers, query_params)

    if not token:
        # Check environment variable
        token = os.environ.get("PROPEL_AUTH_TOKEN")

    if token:
        try:
            payload = jwt.decode(
                token, settings.SECRET_KEY, algorithms=[security.ALGORITHM]
            )
            token_data = TokenPayload(**payload)
            if not token_data.sub:
                raise ToolError("Token missing user subject")
            user_id = uuid.UUID(str(token_data.sub))
        except (InvalidTokenError, ValidationError, ValueError) as exc:
            raise ToolError(f"Invalid or expired access token: {exc}") from exc

        user = session.get(User, user_id)
        if not user:
            raise ToolError(f"User with ID {user_id} not found")
        if not user.is_active:
            raise ToolError("User account is inactive")
        return user

    # Check PROPEL_USER_EMAIL environment variable
    user_email = os.environ.get("PROPEL_USER_EMAIL")
    if user_email:
        statement = select(User).where(User.email == user_email)
        user = session.exec(statement).first()
        if user:
            if not user.is_active:
                raise ToolError(f"User {user_email} is inactive")
            return user
        raise ToolError(f"Specified PROPEL user '{user_email}' not found in database")

    # In local stdio mode (when ctx is None or headers/request empty), fallback to FIRST_SUPERUSER
    if (
        ctx is None
        and hasattr(settings, "FIRST_SUPERUSER")
        and settings.FIRST_SUPERUSER
    ):
        statement = select(User).where(User.email == settings.FIRST_SUPERUSER)
        user = session.exec(statement).first()
        if user:
            return user

    raise ToolError(
        "Authentication required. Please provide a Bearer token via Authorization header, "
        "?token= query parameter, or set PROPEL_USER_EMAIL in your environment."
    )
