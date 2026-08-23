import uuid
from typing import Any

from fastapi import APIRouter, HTTPException
from sqlmodel import col, func, select

from app.api.deps import CurrentUser, SessionDep
from app.models import (
    JobApplication,
    JobApplicationCreate,
    JobApplicationPublic,
    JobApplicationsPublic,
    JobApplicationUpdate,
    Message,
)

router = APIRouter(prefix="/jobapplications", tags=["jobapplications"])


@router.get("/", response_model=JobApplicationsPublic)
def read_jobapplications(
    session: SessionDep, current_user: CurrentUser, skip: int = 0, limit: int = 100
) -> Any:
    """
    Retrieve job applications.
    """

    if current_user.is_superuser:
        count_statement = select(func.count()).select_from(JobApplication)
        count = session.exec(count_statement).one()
        statement = (
            select(JobApplication)
            .order_by(col(JobApplication.created_at).desc())
            .offset(skip)
            .limit(limit)
        )
        jobapplications = session.exec(statement).all()
    else:
        count_statement = (
            select(func.count())
            .select_from(JobApplication)
            .where(JobApplication.owner_id == current_user.id)
        )
        count = session.exec(count_statement).one()
        statement = (
            select(JobApplication)
            .where(JobApplication.owner_id == current_user.id)
            .order_by(col(JobApplication.created_at).desc())
            .offset(skip)
            .limit(limit)
        )
        jobapplications = session.exec(statement).all()

    jobapplications_public = [
        JobApplicationPublic.model_validate(jobapplication)
        for jobapplication in jobapplications
    ]
    return JobApplicationsPublic(data=jobapplications_public, count=count)


@router.get("/{id}", response_model=JobApplicationPublic)
def read_jobapplication(
    session: SessionDep, current_user: CurrentUser, id: uuid.UUID
) -> Any:
    jobapplication = session.get(JobApplication, id)
    if not jobapplication:
        raise HTTPException(status_code=404, detail="Job Application not found")
    if not current_user.is_superuser and (jobapplication.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return jobapplication


@router.post("/", response_model=JobApplicationPublic)
def create_jobapplication(
    *, session: SessionDep, current_user: CurrentUser, item_in: JobApplicationCreate
) -> Any:
    """
    Create new job application.
    """
    jobapplication = JobApplication.model_validate(
        item_in, update={"owner_id": current_user.id}
    )
    session.add(jobapplication)
    session.commit()
    session.refresh(jobapplication)
    return jobapplication


@router.put("/{id}", response_model=JobApplicationPublic)
def update_jobapplication(
    *,
    session: SessionDep,
    current_user: CurrentUser,
    id: uuid.UUID,
    item_in: JobApplicationUpdate,
) -> Any:
    """
    Update a job application.
    """
    jobapplication = session.get(JobApplication, id)
    if not jobapplication:
        raise HTTPException(status_code=404, detail="Job Application not found")
    if not current_user.is_superuser and (jobapplication.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    update_dict = item_in.model_dump(exclude_unset=True)
    jobapplication.sqlmodel_update(update_dict)
    session.add(jobapplication)
    session.commit()
    session.refresh(jobapplication)
    return jobapplication


@router.delete("/{id}")
def delete_jobapplication(
    session: SessionDep, current_user: CurrentUser, id: uuid.UUID
) -> Message:
    """
    Delete a job application.
    """
    jobapplication = session.get(JobApplication, id)
    if not jobapplication:
        raise HTTPException(status_code=404, detail="Job Application not found")
    if not current_user.is_superuser and (jobapplication.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    session.delete(jobapplication)
    session.commit()
    return Message(message="Job Application deleted successfully")
