@echo off
echo ==========================================
echo   MasterService - Quick Start
echo ==========================================
echo.

if not exist .env (
  echo Creating .env file...
  copy .env.example .env >nul
  echo.
  echo [IMPORTANT] Open .env in Notepad and paste your DATABASE_URL from Supabase
  echo Then run this file again.
  echo.
  pause
  exit /b
)

echo Step 1: Installing dependencies...
call npm install
if errorlevel 1 (
  echo ERROR: npm install failed
  echo Make sure Node.js is installed from nodejs.org
  pause
  exit /b
)

echo Step 2: Generating Prisma client...
call npx prisma generate
if errorlevel 1 (
  echo ERROR: prisma generate failed
  pause
  exit /b
)

echo Step 3: Starting development server...
echo.
echo ==========================================
echo   Server will start at http://localhost:3000
echo   Press Ctrl+C to stop
echo ==========================================
echo.
call npm run dev
pause
