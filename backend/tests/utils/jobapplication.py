import random
import uuid

from sqlmodel import Session

from app.models import ApplicationStage, JobApplication, JobApplicationCreate
from tests.utils.user import create_random_user
from tests.utils.utils import random_lower_string

COMPANIES = [
    "Stripe",
    "Linear",
    "Vercel",
    "Figma",
    "OpenAI",
    "GitHub",
    "Anthropic",
    "Supabase",
]

SALARIES = [
    "$140,000 - $160,000",
    "$175,000 - $200,000",
    "$210,000 - $240,000",
    "$250,000+",
]


def create_random_jobapplication(
    db: Session,
    owner_id: uuid.UUID | None = None,
    stage: ApplicationStage = ApplicationStage.waiting,
) -> JobApplication:
    if owner_id is None:
        user = create_random_user(db)
        owner_id = user.id
    assert owner_id is not None

    company = random.choice(COMPANIES)
    salary = random.choice(SALARIES)
    description = f"Role notes for {company}: {random_lower_string()}"

    item_in = JobApplicationCreate(
        company_name=company,
        salary=salary,
        stage=stage,
        description=description,
    )
    jobapplication = JobApplication.model_validate(
        item_in, update={"owner_id": owner_id}
    )
    db.add(jobapplication)
    db.commit()
    db.refresh(jobapplication)
    return jobapplication
