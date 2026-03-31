@echo off
echo ========================================
echo   Student Dashboard System
echo ========================================
echo.
echo Starting server...
echo.
echo Server will open in your browser automatically
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Try Python first
python server.py 2>nul
if %errorlevel% neq 0 (
    REM Try Python 3
    python3 server.py 2>nul
    if %errorlevel% neq 0 (
        REM Try Node.js
        node server.js 2>nul
        if %errorlevel% neq 0 (
            echo.
            echo ERROR: Could not start server!
            echo.
            echo Please install one of the following:
            echo - Python 3: https://www.python.org/
            echo - Node.js: https://nodejs.org/
            echo.
            echo Or simply double-click index.html to open in browser
            echo.
            pause
        )
    )
)

