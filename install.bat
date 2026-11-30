@echo off
rem SpaceCoffee-1 simulator: one-time setup. Creates a private Python
rem environment in .venv next to this file and installs the requirements
rem into it, so it does not depend on which Python "pip" points at.
cd /d "%~dp0"

rem setup.bat may already have chosen the Python to use (PY)
if defined PY goto :havepy
where py >nul 2>nul
if %errorlevel%==0 (set "PY=py -3") else (set "PY=python")
:havepy

echo Creating Python environment in .venv ...
%PY% -m venv .venv
if errorlevel 1 goto :err

echo Installing requirements ...
".venv\Scripts\python.exe" -m pip install --upgrade pip
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto :err

echo.
echo Setup finished. Double-click run.bat to start the simulator.
pause
exit /b 0

:err
echo.
echo Setup FAILED. Check that Python 3.10 or newer is installed (python.org)
echo and that this folder is writable, then run install.bat again.
pause
exit /b 1
