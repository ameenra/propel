#!/usr/bin/env bash
# ==============================================================================
# Helper Script: Test and Update DATABASE_URL in GCP Secret Manager
# ==============================================================================
# Usage:
#   ./scripts/set-database-url.sh "postgresql://postgres.[ref]:[pass]@aws-0-[region].pooler.supabase.com:5432/postgres?sslmode=require"
#   or run without arguments for interactive prompt:
#   ./scripts/set-database-url.sh
# ==============================================================================

set -euo pipefail

PROJECT_ID="${PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || true)}"
DB_URL="${1:-}"

if [[ -z "${DB_URL}" ]]; then
  echo "=============================================================================="
  echo " Propel: Set Cloud Database URL for GCP Cloud Run"
  echo "=============================================================================="
  echo "Tip: For Supabase, use your Session Pooler or Direct connection URI (port 5432):"
  echo "  postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres?sslmode=require"
  echo ""
  read -r -p "Enter PostgreSQL connection URL: " DB_URL
fi

if [[ -z "${DB_URL}" ]]; then
  echo "[-] ERROR: Database URL cannot be empty."
  exit 1
fi

if [[ -z "${PROJECT_ID}" ]]; then
  echo "[-] ERROR: GCP PROJECT_ID is not set and could not be detected from gcloud."
  echo "    Please run: export PROJECT_ID=\"your-gcp-project-id\" or gcloud config set project <PROJECT_ID>"
  exit 1
fi

echo "[+] Verifying database URL format..."
# Test URL with Python Pydantic PostgresDsn
uv run python -c "
import sys
from pydantic import PostgresDsn, TypeAdapter
ta = TypeAdapter(PostgresDsn)
try:
    ta.validate_python(sys.argv[1])
    print('    [OK] Valid PostgreSQL connection URI.')
except Exception as e:
    print(f'    [-] Invalid database URL: {e}', file=sys.stderr)
    sys.exit(1)
" "${DB_URL}"

echo "[+] Testing database connectivity (SELECT 1)..."
uv run python -c "
import sys
from sqlalchemy import create_engine, select
db_url = sys.argv[1]
for scheme in ('postgres://', 'postgresql://'):
    if db_url.startswith(scheme):
        db_url = db_url.replace(scheme, 'postgresql+psycopg://', 1)
        break

engine = create_engine(db_url, pool_pre_ping=True)
try:
    with engine.connect() as conn:
        res = conn.execute(select(1)).scalar()
        print('    [OK] Connected to database successfully! (select 1 ->', res, ')')
except Exception as e:
    print(f'    [-] Connection test failed: {e}', file=sys.stderr)
    print('    Please check your database password, host, and sslmode parameter.', file=sys.stderr)
    sys.exit(1)
" "${DB_URL}"

echo "[+] Uploading new DATABASE_URL to GCP Secret Manager (Project: ${PROJECT_ID})..."
echo -n "${DB_URL}" | gcloud secrets versions add DATABASE_URL \
  --data-file=- \
  --project="${PROJECT_ID}"

echo ""
echo "=============================================================================="
echo " [OK] SUCCESS: DATABASE_URL secret updated in Google Secret Manager!"
echo " The next deployment or Cloud Run revision will automatically connect,"
echo " run pending Alembic migrations, and serve the application."
echo "=============================================================================="
