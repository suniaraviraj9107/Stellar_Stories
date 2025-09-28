@echo off
echo SpaceQuest Game Builder
echo =====================
echo.

REM Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check for npm
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo Error: npm is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Installing dependencies...
cd spacequest-app
npm install

if %ERRORLEVEL% neq 0 (
    echo.
    echo Error installing dependencies
    pause
    exit /b 1
)

echo.
echo Building SpaceQuest Game installer...
npm run build-win

if %ERRORLEVEL% neq 0 (
    echo.
    echo Error building installer
    pause
    exit /b 1
)

echo.
echo Build complete! Installer is in spacequest-app\dist folder
echo.
pause