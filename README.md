# Propel 🚀

**The Modern Job Application Tracker & Career Pipeline Engine**

[![Deploy to Google Cloud Run](https://github.com/ameenra/propel/actions/workflows/deploy.yml/badge.svg)](https://github.com/ameenra/propel/actions/workflows/deploy.yml)
[![Test Backend](https://github.com/ameenra/propel/actions/workflows/test-backend.yml/badge.svg)](https://github.com/ameenra/propel/actions/workflows/test-backend.yml)
[![Test Docker Compose](https://github.com/ameenra/propel/actions/workflows/test-docker-compose.yml/badge.svg)](https://github.com/ameenra/propel/actions/workflows/test-docker-compose.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Propel is a full-stack web application designed for ambitious professionals to take control of their job search. It provides an intuitive pipeline board to organize applications across every stage, track active interview loops, calculate negotiation leverage, and manage career momentum in one unified platform.

---

## ✨ Features

- **Interactive Kanban Pipeline**: Drag and organize applications across five core stages: *Waiting*, *Scheduled*, *Interviewed*, *Accepted*, and *Rejected*.
- **Comprehensive Table View**: Sortable, filterable list view for high-volume tracking and quick status updates.
- **Real-Time Pipeline Scoreboard**: Live metrics tracking total applications, active interview rounds, market conversion rates, and top pending offers.
- **Negotiation & ROI Calculator**: Simulate application velocity, anticipated interview loops, and counter-offer compensation uplifts from concurrent offers.
- **Authentication & User Management**: Instant sign-up, JWT token-based authentication, password recovery via email, and profile settings.
- **Superuser Admin Dashboard**: Dedicated administrative interface for managing users, roles, and platform permissions.
- **Public Showcase & Demo**: High-conversion landing page with an interactive Kanban board demo, testimonials, and FAQs.
- **Automated Client Generation**: End-to-end type safety between FastAPI backend endpoints and the React frontend using `@hey-api/openapi-ts`.

---

## 🛠️ Technology Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com) (Python 3.14)
- **Database ORM**: [SQLModel](https://sqlmodel.tiangolo.com) / [SQLAlchemy](https://www.sqlalchemy.org)
- **Migrations**: [Alembic](https://alembic.sqlalchemy.org)
- **Database**: [PostgreSQL 18](https://www.postgresql.org)
- **Validation & Settings**: [Pydantic v2](https://docs.pydantic.dev) & `pydantic-settings`
- **Package & Virtual Environment**: [uv](https://docs.astral.sh/uv/)
- **Testing**: [Pytest](https://pytest.org) with coverage reporting
- **Emailing**: [Mailpit](https://mailpit.axllent.org) for local SMTP testing; [React Email](https://react.email) for templates

### Frontend
- **Framework**: [React 19](https://react.dev) with [TypeScript](https://www.typescriptlang.org)
- **Build Tool**: [Vite 8](https://vitejs.dev) with SWC compiler
- **Runtime & Package Manager**: [Bun](https://bun.sh)
- **Routing**: [TanStack Router](https://tanstack.com/router) (file-based routing)
- **Data Fetching & Cache**: [TanStack Query](https://tanstack.com/query)
- **Styling & Components**: [Tailwind CSS v4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com), and Radix UI primitives
- **Motion & Polish**: [Motion](https://motion.dev) (Framer Motion) and [Sonner](https://sonner.emilkowal.ski) toasts
- **Code Quality**: [Biome](https://biomejs.dev)

### Infrastructure & DevOps
- **Local Orchestration**: [Docker Compose](https://www.docker.com) with [Traefik 3.6](https://traefik.io) reverse proxy
- **Cloud Deployment**: Serverless container hosting on [Google Cloud Run](https://cloud.google.com/run) via [Google Artifact Registry](https://cloud.google.com/artifact-registry)
- **Authentication & CI/CD**: Keyless authentication using [GCP Workload Identity Federation (WIF)](https://cloud.google.com/iam/docs/workload-identity-federation) in GitHub Actions

---

## 📂 Project Structure

```text
propel/
├── backend/                   # FastAPI backend service
│   ├── app/
│   │   ├── alembic/           # Alembic database migration scripts
│   │   ├── api/routes/        # REST endpoints (jobapplications, users, login, etc.)
│   │   ├── core/              # Config, database engine, security utils
│   │   ├── email-templates/   # Rendered HTML email templates
│   │   ├── models.py          # SQLModel database & API models
│   │   └── main.py            # FastAPI application entrypoint
│   ├── scripts/               # Prestart, migration, and testing shell scripts
│   ├── tests/                 # Pytest test suite
│   ├── Dockerfile             # Multi-stage production Dockerfile
│   └── pyproject.toml         # Backend Python dependencies (uv)
├── frontend/                  # React + Vite frontend application
│   ├── src/
│   │   ├── client/            # Automatically generated OpenAPI client
│   │   ├── components/        # React components (Dashboard, Landing, Admin, UI)
│   │   ├── hooks/             # Custom React hooks (useAuth, etc.)
│   │   ├── routes/            # TanStack file-based routes
│   │   └── main.tsx           # Frontend entrypoint
│   └── package.json           # Frontend dependencies & scripts
├── packages/react-email/      # Transactional email components
├── scripts/                   # Root developer scripts (generate-client, tests)
├── .github/workflows/         # CI/CD pipelines (test, pre-commit, deploy)
├── bootstrap-gcp.sh           # GCP infrastructure provisioning script
├── compose.yml                # Base Docker Compose configuration
├── compose.override.yml       # Local development overrides & hot-reloading
└── compose.deploy.yml         # Self-hosted production compose with Traefik SSL
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [uv](https://docs.astral.sh/uv/) (Python package manager)
- [Bun](https://bun.sh/) (Frontend package manager & runtime)

### 1. Clone & Configure Environment

```bash
git clone git@github.com:ameenra/propel.git
cd propel
cp .env.example .env
```

Review `.env` and configure credentials as needed. For local development, the defaults in `.env.example` will work out of the box.

### 2. Run with Docker Compose (Recommended)

Start the full stack with hot-reloading:

```bash
# Run migrations and seed the initial superuser
docker compose run --rm backend bash scripts/prestart.sh

# Start the stack (Backend, Frontend build, PostgreSQL, Traefik)
docker compose up -d
```

To watch for changes during development:
```bash
docker compose watch
```

Once up, access the services:
- **Application**: [http://localhost:8000](http://localhost:8000) (or via Traefik on port `80`)
- **Interactive API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Alternative API Docs (ReDoc)**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **Traefik Dashboard**: [http://localhost:8090](http://localhost:8090)

---

### 3. Local Development (Independent Services)

If you prefer running backend and frontend directly on your host machine:

#### Step A: Start Postgres & Mailpit

```bash
docker compose up -d db mailpit
```

#### Step B: Start Backend

From the project root:

```bash
cd backend
uv sync
uv run bash scripts/prestart.sh
uv run fastapi dev
```

The FastAPI backend will start on [http://localhost:8000](http://localhost:8000).

#### Step C: Start Frontend

In a separate terminal:

```bash
cd frontend
bun install
bun run dev
```

The Vite dev server will run on [http://localhost:5173](http://localhost:5173) with instant HMR and API proxying.

---

## 🔄 API Client Generation

When modifying API routes or models in `backend/app/`, regenerate the frontend TypeScript client to ensure complete type safety:

```bash
# Make sure the backend is running, then run:
bash ./scripts/generate-client.sh
```

Or from the `frontend/` directory:
```bash
cd frontend
bun run generate-client
```

---

## 🗄️ Database Migrations

Alembic manages migrations using SQLModel models defined in `backend/app/models.py`.

```bash
cd backend

# Create an autogenerated migration after changing models
uv run alembic revision --autogenerate -m "Add new column or model"

# Apply pending migrations
uv run alembic upgrade head
```

---

## 🧪 Testing & Code Quality

### Backend Tests

Run the full test suite with Pytest and coverage verification:

```bash
cd backend
uv run bash scripts/test.sh
```

To test the entire Dockerized stack:

```bash
bash ./scripts/test-local.sh
```

### Code Formatting & Linting

```bash
# Frontend linting (Biome)
cd frontend
bun run lint

# Backend formatting & linting
cd backend
uv run bash scripts/lint.sh
uv run bash scripts/format.sh
```

---

## 🚢 Deployment

### Google Cloud Run (Production CI/CD)

The repository includes a production deployment workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that builds the unified container and deploys it to Google Cloud Run with zero downtime.

To bootstrap the GCP infrastructure, run the included setup script:

```bash
export PROJECT_ID="your-gcp-project-id"
export GITHUB_REPO="your-github-username/propel"
./bootstrap-gcp.sh
```

This provisions:
- Artifact Registry container repository
- Cloud Run service account with least-privilege IAM roles
- Workload Identity Federation (WIF) for secure, keyless GitHub Actions deployments
- Secret Manager bindings for `SECRET_KEY`, `FIRST_SUPERUSER_PASSWORD`, and `DATABASE_URL`

#### Database Setup (Supabase / Managed PostgreSQL)

Cloud Run is a stateless serverless container runtime. To connect a managed database (such as a free [Supabase](https://supabase.com) project):

1. Create a Supabase project and copy your connection string (URI) from **Project Settings → Database** (Port `5432` Session pooler or direct connection).
2. Run the included testing & configuration helper to validate connectivity and save the secret to Google Secret Manager:

```bash
./scripts/set-database-url.sh "postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres?sslmode=require"
```

3. Ensure `SECRET_KEY` and `FIRST_SUPERUSER_PASSWORD` are also populated in Secret Manager:

```bash
gcloud secrets versions add SECRET_KEY --data-file=<(openssl rand -hex 32)
gcloud secrets versions add FIRST_SUPERUSER_PASSWORD --data-file=<(openssl rand -hex 16)
```

The container automatically tests connectivity, executes pending Alembic migrations, seeds the administrator user, and starts FastAPI.

### Self-Hosted Deployment (Docker Compose)

For running on a VPS or dedicated server:

```bash
# Set your production DOMAIN and secrets in .env
docker compose -f compose.yml -f compose.deploy.yml up -d
```

Traefik automatically handles Let's Encrypt SSL certificates, HTTP-to-HTTPS redirection, and reverse proxy routing.

---

## 📄 Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)

---

## 📜 License

This project is licensed under the terms of the [MIT License](LICENSE).
