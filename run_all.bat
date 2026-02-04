@echo off
setlocal
echo 🪴 Starting Garden Finance Project...

:: Kill existing processes
taskkill /F /IM node.exe /T 2>nul
taskkill /F /IM python.exe /T 2>nul

echo [1/3] Checking dependencies...
if not exist "node_modules" npm install concurrently --no-save

echo [2/3] Launching Backend Server...
start "Garden Backend" /min cmd /k "cd backend && pip install -r requirements.txt && python main.py"

echo [3/3] Launching Frontend UI...
start "Garden Frontend" /min cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ✨ Application is spinning up! 
echo.
echo 🔗 ONE LINK TO ACCESS EVERYTHING:
echo    http://localhost:5173
echo.
echo (Wait a few seconds for servers to initialize before opening the link)
echo.
pause
