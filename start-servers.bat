@echo off
echo Starting Task Manager Application...
echo.

echo Installing React dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install React dependencies
    pause
    exit /b 1
)

echo.
echo Installing Express server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Failed to install Express dependencies
    pause
    exit /b 1
)

echo.
echo Starting Express server on port 5000...
start "Express Server" cmd /k "cd server && npm start"

echo.
echo Waiting 3 seconds for Express server to start...
timeout /t 3 /nobreak > nul

echo.
echo Starting React development server on port 3000...
start "React App" cmd /k "npm start"

echo.
echo Both servers are starting up!
echo Express API: http://localhost:5000
echo React App: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
