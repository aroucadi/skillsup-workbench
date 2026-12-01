# Deploy Role Pivot Engine to Google Cloud Run (PowerShell)
param (
    [string]$ProjectId = "vyra-509011",
    [string]$Region = "europe-west1",
    [string]$ServiceName = "skillsup-workbench"
)

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "DEPLOYING ROLE PIVOT ENGINE TO GOOGLE CLOUD RUN" -ForegroundColor Cyan
Write-Host "Project:  $ProjectId"
Write-Host "Region:   $Region"
Write-Host "Service:  $ServiceName"
Write-Host "==================================================" -ForegroundColor Cyan

gcloud run deploy $ServiceName `
  --source app `
  --region $Region `
  --project $ProjectId `
  --allow-unauthenticated `
  --port 8080 `
  --min-instances 0 `
  --max-instances 2 `
  --memory 256Mi `
  --cpu 1

Write-Host "Deployment completed successfully." -ForegroundColor Green
