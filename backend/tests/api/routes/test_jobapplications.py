import uuid

from fastapi.testclient import TestClient
from sqlmodel import Session

from app.core.config import settings
from app.models import ApplicationStage
from tests.utils.jobapplication import create_random_jobapplication
from tests.utils.user import create_random_user


def test_create_jobapplication(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    data = {
        "company_name": "Acme Corp",
        "salary": "$180,000",
        "stage": "Waiting",
        "description": "Senior Full-Stack Engineer referral application",
    }
    response = client.post(
        f"{settings.API_V1_STR}/jobapplications/",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["company_name"] == data["company_name"]
    assert content["salary"] == data["salary"]
    assert content["stage"] == data["stage"]
    assert content["description"] == data["description"]
    assert "id" in content
    assert "owner_id" in content
    assert "created_at" in content


def test_create_jobapplication_default_stage(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    data = {
        "company_name": "Linear Tech",
        "salary": "$200,000",
    }
    response = client.post(
        f"{settings.API_V1_STR}/jobapplications/",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["company_name"] == data["company_name"]
    assert content["stage"] == "Waiting"


def test_read_jobapplication(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    jobapplication = create_random_jobapplication(db)
    response = client.get(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["company_name"] == jobapplication.company_name
    assert content["stage"] == jobapplication.stage
    assert content["id"] == str(jobapplication.id)
    assert content["owner_id"] == str(jobapplication.owner_id)


def test_read_jobapplication_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    response = client.get(
        f"{settings.API_V1_STR}/jobapplications/{uuid.uuid4()}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "Job Application not found"


def test_read_jobapplication_not_enough_permissions(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    # Created with a different random user as owner
    other_user = create_random_user(db)
    jobapplication = create_random_jobapplication(db, owner_id=other_user.id)
    response = client.get(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"


def test_read_jobapplications(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    create_random_jobapplication(db)
    create_random_jobapplication(db)
    response = client.get(
        f"{settings.API_V1_STR}/jobapplications/",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert len(content["data"]) >= 2
    assert content["count"] >= 2


def test_read_jobapplications_as_normal_user(
    client: TestClient, normal_user_token_headers: dict[str, str]
) -> None:
    response = client.get(
        f"{settings.API_V1_STR}/jobapplications/",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert "data" in content
    assert "count" in content


def test_update_jobapplication(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    jobapplication = create_random_jobapplication(db)
    data = {
        "company_name": "Updated Corp",
        "salary": "$210,000",
        "stage": "Scheduled",
        "description": "Technical phone screen booked for next Tuesday",
    }
    response = client.put(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["company_name"] == data["company_name"]
    assert content["salary"] == data["salary"]
    assert content["stage"] == data["stage"]
    assert content["description"] == data["description"]
    assert content["id"] == str(jobapplication.id)


def test_update_jobapplication_stage_progression(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    jobapplication = create_random_jobapplication(db, stage=ApplicationStage.waiting)

    # 1. Advance to Scheduled
    r1 = client.put(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=superuser_token_headers,
        json={"stage": "Scheduled"},
    )
    assert r1.status_code == 200
    assert r1.json()["stage"] == "Scheduled"

    # 2. Advance to Interviewed
    r2 = client.put(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=superuser_token_headers,
        json={"stage": "Interviewed"},
    )
    assert r2.status_code == 200
    assert r2.json()["stage"] == "Interviewed"

    # 3. Advance to Accepted
    r3 = client.put(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=superuser_token_headers,
        json={"stage": "Accepted"},
    )
    assert r3.status_code == 200
    assert r3.json()["stage"] == "Accepted"


def test_update_jobapplication_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    data = {"company_name": "Ghost Corp"}
    response = client.put(
        f"{settings.API_V1_STR}/jobapplications/{uuid.uuid4()}",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "Job Application not found"


def test_update_jobapplication_not_enough_permissions(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    other_user = create_random_user(db)
    jobapplication = create_random_jobapplication(db, owner_id=other_user.id)
    data = {"company_name": "Unauthorized Update"}
    response = client.put(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=normal_user_token_headers,
        json=data,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"


def test_delete_jobapplication(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    jobapplication = create_random_jobapplication(db)
    response = client.delete(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["message"] == "Job Application deleted successfully"


def test_delete_jobapplication_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    response = client.delete(
        f"{settings.API_V1_STR}/jobapplications/{uuid.uuid4()}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "Job Application not found"


def test_delete_jobapplication_not_enough_permissions(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    other_user = create_random_user(db)
    jobapplication = create_random_jobapplication(db, owner_id=other_user.id)
    response = client.delete(
        f"{settings.API_V1_STR}/jobapplications/{jobapplication.id}",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"
