# FastAPI Project - Backend

## Requirements

* [Docker](https://www.docker.com/).
* [uv](https://docs.astral.sh/uv/) for Python package and environment management.

## Local Development

Run the backend locally and connect it to PostgreSQL in Docker Compose.

From the project root, start PostgreSQL and Mailpit:

```console
$ docker compose up -d db mailpit
```

Then, from `./backend/`, install the dependencies, prepare the database, and start the development server:

```console
$ uv sync
$ uv run bash scripts/prestart.sh
$ uv run fastapi dev
```

The API is available at `http://localhost:8000`, with automatic interactive docs at `http://localhost:8000/docs`.

## General Workflow

Run backend commands from `./backend/` with `uv run`. Make sure your editor uses the Python interpreter at `.venv/bin/python` in the project root.

Modify or add SQLModel models for data and SQL tables in `./backend/app/models.py`, API endpoints in `./backend/app/api/`, CRUD (Create, Read, Update, Delete) utils in `./backend/app/crud.py`.

## VS Code

There are already configurations in place to run the backend through the VS Code debugger, so that you can use breakpoints, pause and explore variables, etc.

The setup is also already configured so you can run the tests through the VS Code Python tests tab.

## Full Stack with Docker Compose

To run the backend and built frontend in Docker Compose:

```console
$ docker compose run --rm backend bash scripts/prestart.sh
$ docker compose watch
```

The application is available at `http://localhost:8000`.

### Docker Compose Override

The `compose.override.yml` file contains local settings for published ports, source synchronization, automatic image rebuilds, and backend reloads. Docker Compose applies it automatically when you run `docker compose` without an explicit file list.

To open a shell in the backend container:

```console
$ docker compose exec backend bash
```

## Backend Tests

To test the backend from the `backend` directory, run:

```console
$ uv run bash scripts/test.sh
```

The tests run with Pytest. Modify existing tests or add new ones in `./backend/tests/`.

If you use GitHub Actions, the tests will run automatically.

### Test a Running Stack

If your stack is already up and you just want to run the tests, you can use:

```bash
docker compose exec backend bash scripts/tests-start.sh
```

The `/app/backend/scripts/tests-start.sh` script calls `pytest` after making sure that the rest of the stack is running. If you need to pass extra arguments to `pytest`, you can pass them to that command and they will be forwarded.

For example, to stop on first error:

```bash
docker compose exec backend bash scripts/tests-start.sh -x
```

### Test Coverage

When the tests run, they generate `htmlcov/index.html`. Open it in your browser to inspect the test coverage.

## Migrations

Make sure you create a revision of your models and upgrade the database with that revision every time you change them. From the `backend` directory, use `uv` to run Alembic against the PostgreSQL container:

* Alembic is already configured to import your SQLModel models from `./backend/app/models.py`.

* After changing a model (for example, adding a column), create a revision:

```console
$ uv run alembic revision --autogenerate -m "Add column last_name to User model"
```

* Commit to the git repository the files generated in the alembic directory.

* After creating the revision, run the migration in the database (this is what will actually change the database):

```console
$ uv run alembic upgrade head
```

If you don't want to use migrations at all, uncomment the lines in the file at `./backend/app/core/db.py` that end in:

```python
SQLModel.metadata.create_all(engine)
```

and comment the line in the file `scripts/prestart.sh` that contains:

```console
$ alembic upgrade head
```

If you don't want to start with the default models and want to remove them / modify them, from the beginning, without having any previous revision, you can remove the revision files (`.py` Python files) under `./backend/app/alembic/versions/`. And then create a first migration as described above.

## Email Templates

The email templates are written with [React Email](https://react.email) in `./packages/react-email/`. The `emails` directory holds one component per email and the `ui` directory holds the shared components (layout, heading, button, link, callout).

The rendered HTML in `./backend/app/email-templates/` is generated from those components. It is what the application sends and should not be edited by hand.

To preview the emails while editing them, start the dev server from the root of the project:

```console
$ bun run email:dev
```

Values coming from the backend are declared as Jinja placeholders in the component props, for example `username = "{{ username }}"`. The context for each email is built in `generate_*_email()` in `./backend/app/utils.py`, so a new placeholder needs to be added there too.

Once you are done, regenerate the templates used by the application:

```console
$ bun run email:export
```

---

## 🤖 Model Context Protocol (MCP)

Propel includes a Model Context Protocol (MCP) server that exposes endpoints and tools for AI agents and LLM clients like **Claude Desktop**, **Claude Code**, or automated webhook agents to CRUD job applications and render clean pipeline tables.

### Available MCP Endpoints
- **SSE Stream**: `/api/v1/mcp/sse` (and `/mcp/sse`)
- **Message POST**: `/api/v1/mcp/messages/` (and `/mcp/messages/`)
- **CLI / Stdio**: `python -m app.mcp`

### Available Tools
- **`get_applications_table`**: Returns the user's job applications formatted as an aligned Markdown table with stage icons, target compensation, role extraction, and pipeline statistics.
- **`get_pipeline_stats`**: High-level scoreboard metrics, active pipeline counts, and interview conversion rates.
- **`list_applications`**: List applications with filtering (`stage`, `search`, `limit`, `offset`) and format selection (`table` or `json`).
- **`get_application`**: Retrieve full details of an application by its `id` (UUID) or `company_name`.
- **`create_application`**: Create an application (`company_name`, `stage`, `salary`, `role`, `notes`).
- **`update_application`**: Modify application fields (`id`, `company_name`, `stage`, `salary`, `role`, `notes`).
- **`delete_application`**: Remove an application by `id`.

### Connecting Claude Desktop

#### Option 1: Local Stdio Command
In `~/.config/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "propel": {
      "command": "uv",
      "args": [
        "run",
        "--directory",
        "/path/to/propel/backend",
        "python",
        "-m",
        "app.mcp"
      ],
      "env": {
        "PROPEL_USER_EMAIL": "your-email@example.com"
      }
    }
  }
}
```

#### Option 2: Remote / SSE Stream
With the backend running at `http://localhost:8000`:

```json
{
  "mcpServers": {
    "propel": {
      "url": "http://localhost:8000/api/v1/mcp/sse?token=YOUR_JWT_TOKEN"
    }
  }
}
```

