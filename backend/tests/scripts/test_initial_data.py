from unittest.mock import patch

from app.initial_data import init, main


def test_init() -> None:
    with patch("app.initial_data.init_db") as mock_init_db:
        init()
        mock_init_db.assert_called_once()


def test_main() -> None:
    with patch("app.initial_data.init") as mock_init:
        main()
        mock_init.assert_called_once()
