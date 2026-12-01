#!/usr/bin/env bash
set -e

echo "======================================================================"
echo "  SKILLSUP WORKBENCH // 1-CLICK LOCAL STARTUP"
echo "======================================================================"

cd app
if [ ! -d "node_modules" ]; then
  echo "[SETUP] First-time setup: installing dependencies..."
  npm install
fi

echo "[LAUNCH] Launching browser to http://localhost:5173..."
echo "Mode: Sovereign In-Memory (Zero API Keys Required Out-of-the-Box)"
echo "Press Ctrl+C anytime to stop the server."
echo "======================================================================"
echo ""

if command -v xdg-open > /dev/null; then
  xdg-open http://localhost:5173 &
elif command -v open > /dev/null; then
  open http://localhost:5173 &
fi

npm run dev
