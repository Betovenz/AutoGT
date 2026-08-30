@echo off
setlocal
chcp 65001 >nul

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Please install Node.js or open this project from a terminal that has node.
  pause
  exit /b 1
)

echo Starting AutoGT Pro dev server...
npm run dev

endlocal
