@echo off
rem SpaceCoffee-1 simulator: start the server and open the UI in the browser.
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo First run: setting up the Python environment ...
    call install.bat
    if errorlevel 1 exit /b 1
)

rem Open the browser a few seconds after the server starts.
start "" cmd /c "timeout /t 5 /nobreak >nul & start http://localhost:8000"

echo Starting simulator on http://localhost:8000  (close this window to stop)
".venv\Scripts\python.exe" -m spacecoffee_sim
pause
