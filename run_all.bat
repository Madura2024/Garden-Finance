@echo off
setlocal
echo 🪴 Starting Garden Finance...

:: Kill any existing node/python processes related to this project (optional but helpful)
:: taskkill /F /IM node.exe /T 2>nul
:: taskkill /F /IM python.exe /T 2>nul

echo.
echo [1/2] Starting Backend...
start "Garden Backend" cmd /k "cd backend && pip install -r requirements.txt && python main.py"

echo.
echo [2/2] Starting Frontend...
:: If node_modules is missing or corrupted, we remind the user to clean it if needed
if not exist "frontend\node_modules" (
    echo node_modules missing. Installing dependencies...
)
start "Garden Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ✨ Done! 
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:8000
echo.
pause
