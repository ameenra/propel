from collections.abc import Callable, Generator
from contextlib import contextmanager

from sqlmodel import Session

from app.core.db import engine

_session_override: Callable[[], Generator[Session]] | None = None


def set_mcp_session_override(
    override: Callable[[], Generator[Session]] | None,
) -> None:
    """Set a session override callable (e.g. For tests using an in-memory SQLite engine)."""
    global _session_override
    _session_override = override


@contextmanager
def get_mcp_session() -> Generator[Session]:
    """
    Yields an active database session for MCP operations.
    Uses the configured database engine by default, or an override if configured.
    """
    if _session_override is not None:
        gen = _session_override()
        session = next(gen)
        try:
            yield session
        finally:
            try:
                next(gen)
            except StopIteration:
                pass
    else:
        with Session(engine) as session:
            yield session
