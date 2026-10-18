from collections.abc import Sequence
from datetime import datetime
from typing import Any

from app.models import ApplicationStage, JobApplication

STAGE_ICONS: dict[str, str] = {
    ApplicationStage.waiting.value: "⏳ Waiting",
    ApplicationStage.scheduled.value: "📅 Scheduled",
    ApplicationStage.interviewed.value: "💬 Interviewed",
    ApplicationStage.accepted.value: "🎉 Accepted",
    ApplicationStage.rejected.value: "❌ Rejected",
}


def parse_role_and_notes(description: str | None) -> tuple[str, str]:
    """
    Extract role title and notes from the application description.
    Follows the same convention used in the frontend JobApplicationsTable.
    """
    if not description:
        return "Software Engineering", ""

    lines = description.strip().split("\n")
    first_line = lines[0].strip()

    if first_line.startswith("Role: "):
        role = first_line.replace("Role: ", "").strip()
        remaining_lines = [line.strip() for line in lines[1:] if line.strip()]
        notes = " ".join(remaining_lines)
        return role, notes

    # If first line is reasonably short, treat it as the role, else truncate
    if len(first_line) <= 50 and len(lines) > 1:
        role = first_line
        notes = " ".join(line.strip() for line in lines[1:] if line.strip())
        return role, notes

    return first_line[:40], " ".join(lines)


def format_stage(stage: ApplicationStage | str | None) -> str:
    """Format stage with an emoji indicator."""
    if not stage:
        return STAGE_ICONS.get(ApplicationStage.waiting.value, "⏳ Waiting")

    stage_val = stage.value if isinstance(stage, ApplicationStage) else str(stage)
    # Match case-insensitively
    for val, icon_label in STAGE_ICONS.items():
        if val.lower() == stage_val.lower():
            return icon_label
    return stage_val


def get_pipeline_stats_dict(
    applications: Sequence[JobApplication],
) -> dict[str, Any]:
    """Calculate pipeline distribution statistics."""
    total = len(applications)
    counts: dict[str, int] = {
        ApplicationStage.waiting.value: 0,
        ApplicationStage.scheduled.value: 0,
        ApplicationStage.interviewed.value: 0,
        ApplicationStage.accepted.value: 0,
        ApplicationStage.rejected.value: 0,
    }

    for app in applications:
        stage_val = (
            app.stage.value
            if isinstance(app.stage, ApplicationStage)
            else str(app.stage)
        )
        if stage_val in counts:
            counts[stage_val] += 1
        else:
            # Fallback for any unknown stage string
            counts[stage_val] = counts.get(stage_val, 0) + 1

    interviewed_and_above = (
        counts[ApplicationStage.interviewed.value]
        + counts[ApplicationStage.accepted.value]
    )
    interview_rate = (
        round((interviewed_and_above / total) * 100, 1) if total > 0 else 0.0
    )

    return {
        "total_applications": total,
        "stages": counts,
        "interview_conversion_rate_percent": interview_rate,
        "active_pipeline_count": total - counts[ApplicationStage.rejected.value],
    }


def format_applications_table(
    applications: Sequence[JobApplication],
    title: str = "Job Applications Pipeline",
    include_stats: bool = True,
) -> str:
    """
    Format a sequence of JobApplication models into an aligned Markdown table
    ready for Claude to render directly.
    """
    if not applications:
        return (
            f"### 📊 {title} (0)\n\n"
            "No job applications found matching your criteria. "
            "Use `create_application` to add new applications to your pipeline."
        )

    stats = get_pipeline_stats_dict(applications)
    st = stats["stages"]

    output_lines: list[str] = [
        f"### 📊 {title} (Total: {stats['total_applications']})\n"
    ]

    if include_stats:
        summary_bar = (
            f"**Pipeline Status:** "
            f"⏳ Waiting: {st[ApplicationStage.waiting.value]} | "
            f"📅 Scheduled: {st[ApplicationStage.scheduled.value]} | "
            f"💬 Interviewed: {st[ApplicationStage.interviewed.value]} | "
            f"🎉 Accepted: {st[ApplicationStage.accepted.value]} | "
            f"❌ Rejected: {st[ApplicationStage.rejected.value]}"
        )
        output_lines.append(summary_bar)
        output_lines.append("")

    # Markdown Table Header
    output_lines.append(
        "| Company | Role | Stage | Target Salary | Date Added | Application ID |"
    )
    output_lines.append("| :--- | :--- | :--- | :--- | :--- | :--- |")

    for app in applications:
        role, _ = parse_role_and_notes(app.description)
        stage_str = format_stage(app.stage)
        salary_str = app.salary if app.salary else "—"

        if isinstance(app.created_at, datetime):
            date_str = app.created_at.strftime("%Y-%m-%d")
        else:
            date_str = "—"

        app_id_str = str(app.id)

        # Sanitize pipe symbols to avoid breaking markdown tables
        safe_company = app.company_name.replace("|", "-")
        safe_role = role.replace("|", "-")
        safe_salary = salary_str.replace("|", "-")

        output_lines.append(
            f"| **{safe_company}** | {safe_role} | {stage_str} | {safe_salary} | {date_str} | `{app_id_str}` |"
        )

    return "\n".join(output_lines)


def format_single_application_detail(app: JobApplication) -> str:
    """Format full details of a single job application."""
    role, notes = parse_role_and_notes(app.description)
    stage_str = format_stage(app.stage)
    salary_str = app.salary if app.salary else "Not specified"
    date_str = (
        app.created_at.strftime("%Y-%m-%d %H:%M UTC")
        if isinstance(app.created_at, datetime)
        else "Unknown"
    )

    details = [
        f"## 🏢 {app.company_name}",
        f"- **ID**: `{app.id}`",
        f"- **Stage**: {stage_str}",
        f"- **Role**: {role}",
        f"- **Salary**: {salary_str}",
        f"- **Created At**: {date_str}",
    ]

    if notes:
        details.append(f"\n### 📝 Notes & Description\n{notes}")

    return "\n".join(details)
