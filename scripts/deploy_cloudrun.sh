#!/usr/bin/env bash
# Deploy Role Pivot Engine to Google Cloud Run
set -euo pipefail

PROJECT_ID="${GCP_PROJECT:-vyra-509011}"
REGION="${GCP_REGION:-europe-west1}"
SERVICE_NAME="skillsup-workbench"

echo "=================================================="
echo "DEPLOYING ROLE PIVOT ENGINE TO GOOGLE CLOUD RUN"
echo "Project:  ${PROJECT_ID}"
echo "Region:   ${REGION}"
echo "Service:  ${SERVICE_NAME}"
echo "=================================================="

gcloud run deploy "${SERVICE_NAME}" \
  --source app \
  --region "${REGION}" \
  --project "${PROJECT_ID}" \
  --allow-unauthenticated \
  --port 8080 \
  --min-instances 0 \
  --max-instances 2 \
  --memory 256Mi \
  --cpu 1

echo "Deployment completed successfully."
