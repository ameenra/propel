#!/usr/bin/env bash
set -e

echo "[+] Starting Propel backend container..."

# 1. Run backend pre-start tasks:
#    - Verify PostgreSQL connectivity (with retries)
#    - Apply all pending Alembic migrations (creates tables if new DB)
#    - Seed initial superuser account
echo "[+] Running prestart checks and database migrations..."
bash scripts/prestart.sh

# 2. Launch FastAPI production server (single worker by default to maintain MCP in-memory session affinity)
echo "[+] Starting FastAPI production server on port ${PORT:-8000}..."
exec fastapi run app/main.py --host 0.0.0.0 --port "${PORT:-8000}" --workers "${WORKERS:-1}"

