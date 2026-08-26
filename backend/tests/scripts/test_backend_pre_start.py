from unittest.mock import MagicMock, patch

import pytest
from sqlmodel import select
from tenacity import RetryError, stop_after_attempt

from app.backend_pre_start import init, logger, main


def test_init_successful_connection() -> None:
    engine_mock = MagicMock()

    session_mock = MagicMock()
    session_mock.__enter__.return_value = session_mock

    select1 = select(1)

    with (
        patch("app.backend_pre_start.Session", return_value=session_mock),
        patch("app.backend_pre_start.select", return_value=select1),
        patch.object(logger, "info"),
        patch.object(logger, "error"),
        patch.object(logger, "warn"),
    ):
        try:
            init(engine_mock)
            connection_successful = True
        except Exception:
            connection_successful = False

        assert connection_successful, (
            "The database connection should be successful and not raise an exception."
        )

        session_mock.exec.assert_called_once_with(select1)


def test_init_exception_retry() -> None:
    engine_mock = MagicMock()
    session_mock = MagicMock()
    session_mock.__enter__.return_value = session_mock
    session_mock.exec.side_effect = RuntimeError("DB Connection Error")

    with (
        patch("app.backend_pre_start.Session", return_value=session_mock),
        patch.object(logger, "error"),
        pytest.raises(RetryError),
    ):
        init.retry.stop = stop_after_attempt(1)
        init(engine_mock)


def test_main() -> None:
    with patch("app.backend_pre_start.init") as mock_init:
        main()
        mock_init.assert_called_once()
