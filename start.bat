@echo off
echo ========================================
echo DONG TIEN QUA CAC TRIEU DAI
echo Vietnamese Currency Exhibition Setup
echo ========================================
echo.

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found: 
node --version

echo.
echo [2/4] Installing dependencies...
echo This may take a few minutes...
call npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo [3/4] Building project...
call npm run build

if %errorlevel% neq 0 (
    echo WARNING: Build had issues. Trying dev mode...
)

echo.
echo [4/4] Starting development server...
echo.
echo ========================================
echo Server will start at http://localhost:3000
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call npm run dev
