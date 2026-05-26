@echo off
echo ==========================================
echo   MasterService - Debug Info
echo ==========================================
echo.

echo --- Node Version ---
node --version
echo.

echo --- NPM Version ---
npm --version
echo.

echo --- Checking .env file ---
if exist .env (
  echo .env FOUND
  echo First line of .env:
  head -n 1 .env 2>nul || type .env | findstr /n "^" | findstr "^1:"
) else (
  echo .env NOT FOUND - copy .env.example to .env
)
echo.

echo --- Checking node_modules ---
if exist node_modules (
  echo node_modules FOUND
) else (
  echo node_modules NOT FOUND - run: npm install
)
echo.

echo --- Checking package.json ---
if exist package.json (
  echo package.json FOUND
) else (
  echo package.json NOT FOUND
)
echo.

echo ==========================================
echo   End of debug info
echo ==========================================
pause
