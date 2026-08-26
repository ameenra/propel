import uuid
from datetime import timedelta

import pytest
from fastapi import HTTPException
from sqlmodel import Session

from app.api.deps import (
    get_current_active_superuser,
    get_current_user,
    get_db,
)
from app.core.security import create_access_token
from app.models import User


def test_get_db() -> None:
    db_gen = get_db()
    session = next(db_gen)
    assert isinstance(session, Session)
    with pytest.raises(StopIteration):
        next(db_gen)


def test_get_current_user_invalid_token(db: Session) -> None:
    with pytest.raises(HTTPException) as exc_info:
        get_current_user(session=db, token="invalid_token")
    assert exc_info.value.status_code == 403
    assert exc_info.value.detail == "Could not validate credentials"


def test_get_current_user_invalid_uuid(db: Session) -> None:
    token = create_access_token("not-a-valid-uuid", expires_delta=timedelta(minutes=15))
    with pytest.raises(HTTPException) as exc_info:
        get_current_user(session=db, token=token)
    assert exc_info.value.status_code == 403
    assert exc_info.value.detail == "Could not validate credentials"


def test_get_current_user_not_found(db: Session) -> None:
    random_id = str(uuid.uuid4())
    token = create_access_token(random_id, expires_delta=timedelta(minutes=15))
    with pytest.raises(HTTPException) as exc_info:
        get_current_user(session=db, token=token)
    assert exc_info.value.status_code == 404
    assert exc_info.value.detail == "User not found"


def test_get_current_user_inactive(db: Session) -> None:
    user = User(
        email="inactive_dep@example.com",
        hashed_password="hash",
        is_active=False,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(str(user.id), expires_delta=timedelta(minutes=15))
    with pytest.raises(HTTPException) as exc_info:
        get_current_user(session=db, token=token)
    assert exc_info.value.status_code == 400
    assert exc_info.value.detail == "Inactive user"


def test_get_current_active_superuser_normal_user() -> None:
    normal_user = User(
        email="normal@example.com",
        hashed_password="hash",
        is_active=True,
        is_superuser=False,
    )
    with pytest.raises(HTTPException) as exc_info:
        get_current_active_superuser(current_user=normal_user)
    assert exc_info.value.status_code == 403
    assert exc_info.value.detail == "The user doesn't have enough privileges"
