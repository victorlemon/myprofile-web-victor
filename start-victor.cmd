@echo off
setlocal
cd /d "%~dp0" || exit /b 1
title Victor - localhost:3000
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 22 and reopen this file.
  pause
  exit /b 1
)
if not exist "node_modules\next\dist\bin\next" (
  echo Missing project dependencies. Run pnpm install in this folder.
  pause
  exit /b 1
)
echo Starting Victor at http://localhost:3000/
echo Keep this window open. Press Ctrl+C to stop.
node scripts/start-victor.mjs %1
if errorlevel 1 pause
