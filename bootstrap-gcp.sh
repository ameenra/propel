#!/usr/bin/env bash
# ==============================================================================
# GCP Infrastructure Bootstrap Script for Cloud Run & GitHub Actions CI/CD
# ==============================================================================
# This script provisions:
#  1. Required GCP APIs
#  2. Artifact Registry Docker repository
#  3. Runtime Service Account (for Cloud Run) + IAM roles
#  4. CI/CD Service Account (for GitHub Actions) + Least Privilege IAM roles
#  5. Secret Manager secrets (placeholders) + Access permissions
#  6. Workload Identity Federation (WIF) for keyless GitHub Actions authentication
# ==============================================================================

set -euo pipefail

# ------------------------------------------------------------------------------
# Configuration Variables (Modify these or pass them as environment variables)
# ------------------------------------------------------------------------------
PROJECT_ID="${PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || true)}"
REGION="${REGION:-us-central1}"
APP_NAME="${APP_NAME:-propel}"
GAR_REPO_NAME="${GAR_REPO_NAME:-${APP_NAME}-repo}"

# GitHub Repository: "owner/repo" (e.g., "octocat/hello-world")
GITHUB_REPO="${GITHUB_REPO:-}"

WIF_POOL_NAME="${WIF_POOL_NAME:-github-pool}"
WIF_PROVIDER_NAME="${WIF_PROVIDER_NAME:-github-provider}"

# Service Accounts
GITHUB_ACTIONS_SA="${GITHUB_ACTIONS_SA:-gh-actions-deployer}"
RUNTIME_SA="${RUNTIME_SA:-${APP_NAME}-runner}"

# ------------------------------------------------------------------------------
# Preflight Validations
# ------------------------------------------------------------------------------
if [[ -z "${PROJECT_ID}" ]]; then
  echo "[-] ERROR: PROJECT_ID is not set and could not be detected from gcloud."
  echo "    Please run: export PROJECT_ID=\"your-gcp-project-id\" or gcloud config set project <PROJECT_ID>"
  exit 1
fi

if [[ -z "${GITHUB_REPO}" ]]; then
  echo "[-] ERROR: GITHUB_REPO is not set."
  echo "    Usage: GITHUB_REPO=\"username/repository\" ./bootstrap-gcp.sh"
  exit 1
fi

echo "=============================================================================="
echo " GCP Project ID:          ${PROJECT_ID}"
echo " Region:                  ${REGION}"
echo " App Name:                ${APP_NAME}"
echo " Artifact Registry:       ${GAR_REPO_NAME}"
echo " GitHub Repository:       ${GITHUB_REPO}"
echo " GitHub Actions SA:       ${GITHUB_ACTIONS_SA}@${PROJECT_ID}.iam.gserviceaccount.com"
echo " Cloud Run Runtime SA:    ${RUNTIME_SA}@${PROJECT_ID}.iam.gserviceaccount.com"
echo "=============================================================================="

# Retrieve numeric project number (needed for WIF bindings)
echo "[+] Fetching GCP Project Number..."
PROJECT_NUMBER=$(gcloud projects describe "${PROJECT_ID}" --format="value(projectNumber)")
echo "    Project Number: ${PROJECT_NUMBER}"

# ------------------------------------------------------------------------------
# 1. Enable Required GCP APIs
# ------------------------------------------------------------------------------
echo "[+] Enabling required GCP APIs..."
gcloud services enable \
  run.googleapis.com \
  artifactregistry.googleapis.com \
  secretmanager.googleapis.com \
  iam.googleapis.com \
  iamcredentials.googleapis.com \
  cloudresourcemanager.googleapis.com \
  sqladmin.googleapis.com \
  --project="${PROJECT_ID}"

# ------------------------------------------------------------------------------
# 2. Create Artifact Registry Repository (Docker)
# ------------------------------------------------------------------------------
echo "[+] Checking Artifact Registry repository '${GAR_REPO_NAME}'..."
if ! gcloud artifacts repositories describe "${GAR_REPO_NAME}" --location="${REGION}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "    Creating Artifact Registry Docker repository..."
  gcloud artifacts repositories create "${GAR_REPO_NAME}" \
    --repository-format=docker \
    --location="${REGION}" \
    --description="Docker repository for ${APP_NAME}" \
    --project="${PROJECT_ID}"
else
  echo "    Repository '${GAR_REPO_NAME}' already exists."
fi

# ------------------------------------------------------------------------------
# 3. Create Cloud Run Runtime Service Account
# ------------------------------------------------------------------------------
RUNTIME_SA_EMAIL="${RUNTIME_SA}@${PROJECT_ID}.iam.gserviceaccount.com"
echo "[+] Checking Cloud Run runtime service account '${RUNTIME_SA_EMAIL}'..."
if ! gcloud iam service-accounts describe "${RUNTIME_SA_EMAIL}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "    Creating runtime service account..."
  gcloud iam service-accounts create "${RUNTIME_SA}" \
    --display-name="Cloud Run Runtime SA for ${APP_NAME}" \
    --project="${PROJECT_ID}"
else
  echo "    Runtime service account already exists."
fi

# ------------------------------------------------------------------------------
# 4. Create Secret Manager Secrets & Assign Secret Accessor Role
# ------------------------------------------------------------------------------
echo "[+] Initializing Secret Manager placeholders if they do not exist..."
SECRETS=("SECRET_KEY" "FIRST_SUPERUSER_PASSWORD" "DATABASE_URL")

for SECRET in "${SECRETS[@]}"; do
  if ! gcloud secrets describe "${SECRET}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
    echo "    Creating secret placeholder: ${SECRET}"
    gcloud secrets create "${SECRET}" \
      --replication-policy="automatic" \
      --project="${PROJECT_ID}"
    echo -n "placeholder-value-please-update" | gcloud secrets versions add "${SECRET}" --data-file=- --project="${PROJECT_ID}"
  else
    echo "    Secret '${SECRET}' already exists."
  fi

  # Grant runtime SA permission to read the secret
  gcloud secrets add-iam-policy-binding "${SECRET}" \
    --member="serviceAccount:${RUNTIME_SA_EMAIL}" \
    --role="roles/secretmanager.secretAccessor" \
    --project="${PROJECT_ID}" \
    --condition=None >/dev/null
done

# If using Cloud SQL, grant Cloud SQL Client to Runtime SA
echo "[+] Granting roles/cloudsql.client to Runtime SA (for database connection)..."
gcloud projects add-iam-policy-binding "${PROJECT_ID}" \
  --member="serviceAccount:${RUNTIME_SA_EMAIL}" \
  --role="roles/cloudsql.client" \
  --condition=None >/dev/null

# ------------------------------------------------------------------------------
# 5. Create GitHub Actions Deployer Service Account (Least Privilege)
# ------------------------------------------------------------------------------
GH_SA_EMAIL="${GITHUB_ACTIONS_SA}@${PROJECT_ID}.iam.gserviceaccount.com"
echo "[+] Checking GitHub Actions CI/CD service account '${GH_SA_EMAIL}'..."
if ! gcloud iam service-accounts describe "${GH_SA_EMAIL}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "    Creating CI/CD service account..."
  gcloud iam service-accounts create "${GITHUB_ACTIONS_SA}" \
    --display-name="GitHub Actions CI/CD Deployer" \
    --project="${PROJECT_ID}"
else
  echo "    CI/CD service account already exists."
fi

echo "[+] Assigning least-privilege roles to GitHub Actions Deployer..."

# 5.1 Push images to Artifact Registry
gcloud artifacts repositories add-iam-policy-binding "${GAR_REPO_NAME}" \
  --location="${REGION}" \
  --member="serviceAccount:${GH_SA_EMAIL}" \
  --role="roles/artifactregistry.writer" \
  --project="${PROJECT_ID}" >/dev/null

# 5.2 Deploy and manage Cloud Run services
gcloud projects add-iam-policy-binding "${PROJECT_ID}" \
  --member="serviceAccount:${GH_SA_EMAIL}" \
  --role="roles/run.developer" \
  --condition=None >/dev/null

# 5.3 Allow GitHub Actions SA to act as the Cloud Run Runtime SA (actAs)
gcloud iam service-accounts add-iam-policy-binding "${RUNTIME_SA_EMAIL}" \
  --member="serviceAccount:${GH_SA_EMAIL}" \
  --role="roles/iam.serviceAccountUser" \
  --project="${PROJECT_ID}" \
  --condition=None >/dev/null

# ------------------------------------------------------------------------------
# 6. Setup Workload Identity Federation (WIF) for Keyless GitHub Auth
# ------------------------------------------------------------------------------
echo "[+] Setting up Workload Identity Federation..."

# 6.1 Create Workload Identity Pool
if ! gcloud iam workload-identity-pools describe "${WIF_POOL_NAME}" --location="global" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "    Creating Workload Identity Pool '${WIF_POOL_NAME}'..."
  gcloud iam workload-identity-pools create "${WIF_POOL_NAME}" \
    --location="global" \
    --display-name="GitHub Actions Pool" \
    --description="Workload Identity Pool for GitHub Actions" \
    --project="${PROJECT_ID}"
else
  echo "    Workload Identity Pool '${WIF_POOL_NAME}' already exists."
fi

# 6.2 Create Workload Identity Provider
if ! gcloud iam workload-identity-pools providers describe "${WIF_PROVIDER_NAME}" \
  --workload-identity-pool="${WIF_POOL_NAME}" \
  --location="global" \
  --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "    Creating Workload Identity Provider '${WIF_PROVIDER_NAME}'..."
  gcloud iam workload-identity-pools providers create-oidc "${WIF_PROVIDER_NAME}" \
    --workload-identity-pool="${WIF_POOL_NAME}" \
    --location="global" \
    --issuer-uri="https://token.actions.githubusercontent.com" \
    --attribute-mapping="google.subject=assertion.sub,attribute.actor=assertion.actor,attribute.repository=assertion.repository,attribute.repository_owner=assertion.repository_owner" \
    --attribute-condition="assertion.repository == '${GITHUB_REPO}'" \
    --project="${PROJECT_ID}"
else
  echo "    Workload Identity Provider '${WIF_PROVIDER_NAME}' already exists."
fi

# 6.3 Allow GitHub Actions repository to impersonate the CI/CD Service Account
WIF_PRINCIPAL="principalSet://iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${WIF_POOL_NAME}/attribute.repository/${GITHUB_REPO}"
echo "[+] Binding GitHub repository '${GITHUB_REPO}' to Service Account '${GH_SA_EMAIL}'..."
gcloud iam service-accounts add-iam-policy-binding "${GH_SA_EMAIL}" \
  --member="${WIF_PRINCIPAL}" \
  --role="roles/iam.workloadIdentityUser" \
  --project="${PROJECT_ID}" \
  --condition=None >/dev/null

# ------------------------------------------------------------------------------
# Completion Summary & GitHub Actions Secret Variables Output
# ------------------------------------------------------------------------------
PROVIDER_RESOURCE_NAME="projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${WIF_POOL_NAME}/providers/${WIF_PROVIDER_NAME}"

echo ""
echo "=============================================================================="
echo "                   BOOTSTRAP COMPLETED SUCCESSFULLY!                         "
echo "=============================================================================="
echo ""
echo "Configure the following in GitHub (Settings -> Secrets and variables -> Actions):"
echo ""
echo "Variables (or Secrets):"
echo "  GCP_PROJECT_ID:           ${PROJECT_ID}"
echo "  GCP_REGION:               ${REGION}"
echo "  GAR_REPO_NAME:            ${GAR_REPO_NAME}"
echo "  SERVICE_NAME:             ${APP_NAME}-backend"
echo "  GCP_WIF_PROVIDER:         ${PROVIDER_RESOURCE_NAME}"
echo "  GCP_WIF_SERVICE_ACCOUNT:  ${GH_SA_EMAIL}"
echo "  RUNTIME_SERVICE_ACCOUNT:  ${RUNTIME_SA_EMAIL}"
echo ""
echo "Next Steps: Populate Real Secrets in Secret Manager:"
echo "  gcloud secrets versions add SECRET_KEY --data-file=<(openssl rand -hex 32) --project=${PROJECT_ID}"
echo "  gcloud secrets versions add FIRST_SUPERUSER_PASSWORD --data-file=<(openssl rand -hex 16) --project=${PROJECT_ID}"
echo ""
echo "  For DATABASE_URL, you can use Supabase or Neon (Free Serverless PostgreSQL):"
echo "  Run our automated tester & uploader script:"
echo "    ./scripts/set-database-url.sh"
echo "  Or manually:"
echo "    echo -n 'postgresql://postgres.[REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres?sslmode=require' | \\"
echo "      gcloud secrets versions add DATABASE_URL --data-file=- --project=${PROJECT_ID}"
echo "=============================================================================="
