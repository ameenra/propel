import pytest
from pydantic import ValidationError

from app.core.config import Settings


def test_settings_production_default_secret_raises() -> None:
    with pytest.raises(ValidationError) as exc_info:
        Settings(
            FASTAPI_ENV=None,
            PROJECT_NAME="Propel",
            SECRET_KEY="changethis",
            DATABASE_URL="postgresql://postgres:changethis@localhost:5432/app",
            FIRST_SUPERUSER="admin@example.com",
            FIRST_SUPERUSER_PASSWORD="changethis",
        )
    assert "changethis" in str(exc_info.value)


def test_settings_use_psycopg_driver() -> None:
    settings = Settings(
        FASTAPI_ENV="development",
        PROJECT_NAME="Propel",
        SECRET_KEY="secret",
        DATABASE_URL="postgresql+psycopg://postgres:secret@localhost:5432/app",
        FIRST_SUPERUSER="admin@example.com",
        FIRST_SUPERUSER_PASSWORD="secretpassword",
    )
    assert "postgresql+psycopg://" in str(settings.DATABASE_URL)


def test_settings_emails_enabled() -> None:
    settings = Settings(
        FASTAPI_ENV="development",
        PROJECT_NAME="Propel",
        SECRET_KEY="secret",
        DATABASE_URL="postgresql://postgres:secret@localhost:5432/app",
        FIRST_SUPERUSER="admin@example.com",
        FIRST_SUPERUSER_PASSWORD="secretpassword",
        SMTP_HOST="smtp.example.com",
        EMAILS_FROM_EMAIL="noreply@example.com",
    )
    assert settings.emails_enabled is True
    assert settings.EMAILS_FROM_NAME == "Propel"
