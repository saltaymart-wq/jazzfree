@echo off
title Crimson Ledger Free Studio (Local Server)
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies for first run...
  call npm install
)

if not exist ".next" (
  echo Building production bundle...
  call npm run build
)

echo Opening http://localhost:3000 in your browser...
start "" "http://localhost:3000"

echo Starting local server on port 3000...
call npm run start
pause
