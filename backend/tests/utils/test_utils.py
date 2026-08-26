from unittest.mock import MagicMock, patch

import pytest

from app.core.config import settings
from app.utils import (
    generate_new_account_email,
    generate_password_reset_token,
    generate_reset_password_email,
    generate_test_email,
    render_email_template,
    send_email,
    verify_password_reset_token,
)


def test_render_email_template() -> None:
    content = render_email_template(
        template_name="test_email.html",
        context={"project_name": "Test Project", "email": "test@example.com"},
    )
    assert "Test Project" in content
    assert "test@example.com" in content


def test_generate_test_email() -> None:
    email_data = generate_test_email(email_to="test@example.com")
    assert "Test email" in email_data.subject
    assert "test@example.com" in email_data.html_content


def test_generate_reset_password_email() -> None:
    email_data = generate_reset_password_email(
        email_to="test@example.com", email="test@example.com", token="sampletoken"
    )
    assert "Password recovery" in email_data.subject
    assert "sampletoken" in email_data.html_content


def test_generate_new_account_email() -> None:
    email_data = generate_new_account_email(
        email_to="test@example.com", username="testuser", password="secretpassword"
    )
    assert "New account" in email_data.subject
    assert "testuser" in email_data.html_content
    assert "secretpassword" in email_data.html_content


def test_password_reset_token() -> None:
    email = "test@example.com"
    token = generate_password_reset_token(email=email)
    assert isinstance(token, str)
    verified_email = verify_password_reset_token(token=token)
    assert verified_email == email


def test_verify_password_reset_token_invalid() -> None:
    verified_email = verify_password_reset_token(token="invalid_token")
    assert verified_email is None


def test_send_email_disabled() -> None:
    with (
        patch.object(settings, "SMTP_HOST", None),
        patch.object(settings, "EMAILS_FROM_EMAIL", None),
        pytest.raises(AssertionError),
    ):
        send_email(
            email_to="test@example.com",
            subject="Test",
            html_content="<p>Test</p>",
        )


def test_send_email_success() -> None:
    with (
        patch.object(settings, "SMTP_HOST", "smtp.example.com"),
        patch.object(settings, "SMTP_PORT", 587),
        patch.object(settings, "SMTP_TLS", True),
        patch.object(settings, "SMTP_SSL", False),
        patch.object(settings, "SMTP_USER", "smtp_user"),
        patch.object(settings, "SMTP_PASSWORD", "smtp_pass"),
        patch.object(settings, "EMAILS_FROM_EMAIL", "info@example.com"),
        patch.object(settings, "EMAILS_FROM_NAME", "Propel"),
        patch("emails.message.Message.send") as mock_send,
    ):
        mock_response = MagicMock()
        mock_send.return_value = mock_response

        send_email(
            email_to="recipient@example.com",
            subject="Test Subject",
            html_content="<h1>Hello</h1>",
        )
        mock_send.assert_called_once()


def test_send_email_ssl() -> None:
    with (
        patch.object(settings, "SMTP_HOST", "smtp.example.com"),
        patch.object(settings, "SMTP_PORT", 465),
        patch.object(settings, "SMTP_TLS", False),
        patch.object(settings, "SMTP_SSL", True),
        patch.object(settings, "SMTP_USER", None),
        patch.object(settings, "SMTP_PASSWORD", None),
        patch.object(settings, "EMAILS_FROM_EMAIL", "info@example.com"),
        patch.object(settings, "EMAILS_FROM_NAME", "Propel"),
        patch("emails.message.Message.send") as mock_send,
    ):
        mock_response = MagicMock()
        mock_send.return_value = mock_response

        send_email(
            email_to="recipient@example.com",
            subject="Test Subject",
            html_content="<h1>Hello</h1>",
        )
        mock_send.assert_called_once()
