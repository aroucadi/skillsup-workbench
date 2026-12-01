@echo off
title SkillsUp Workbench Flight Deck
echo ======================================================================
echo   SKILLSUP WORKBENCH // 1-CLICK LOCAL STARTUP
echo ======================================================================
echo [1/2] Checking environment dependencies in ./app...
cd app
if not exist node_modules (
  echo [SETUP] First-time setup: installing dependencies...
  call npm install
)
echo [2/2] Launching browser to http://localhost:5173...
echo.
echo Mode: Sovereign In-Memory (Zero API Keys Required Out-of-the-Box)
echo Press Ctrl+C anytime to stop the server.
echo ======================================================================
echo.
start "" http://localhost:5173
call npm run dev
