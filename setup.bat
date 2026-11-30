@echo off
rem SpaceCoffee-1 simulator: setup on a new computer (Windows 10 / 11, 64-bit).
rem 1. Finds Python 3.10 or newer; if there is none, installs Python 3.12 for this user
rem    (winget if available, otherwise the official installer from python.org).
rem 2. Runs install.bat: private environment in .venv + the requirements (pip comes with Python).
rem Needs an internet connection the first time. Afterwards start the simulator with run.bat.
setlocal
cd /d "%~dp0"
echo SpaceCoffee-1 mission simulator: setup
echo.

call :findpy
if defined PY goto :havepy

echo Python 3.10 or newer was not found. Installing Python 3.12 for this user ...
where winget >nul 2>nul
if errorlevel 1 goto :download
winget install -e --id Python.Python.3.12 --scope user --accept-package-agreements --accept-source-agreements
call :findpy
if defined PY goto :havepy

:download
echo Downloading the Python installer from python.org ...
set "PYINST=%TEMP%\python-3.12.10-amd64.exe"
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol='Tls12'; Invoke-WebRequest -UseBasicParsing 'https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe' -OutFile '%PYINST%'"
if errorlevel 1 goto :nonet
echo Installing Python (this takes a minute) ...
"%PYINST%" /quiet InstallAllUsers=0 PrependPath=1 Include_launcher=1 Include_test=0
call :findpy
if not defined PY goto :fail

:havepy
echo Using Python: %PY%
echo.
call install.bat
exit /b %errorlevel%

rem ---- find a Python >= 3.10 (also right after an install, before PATH is refreshed)
:findpy
set "PY="
set "CHK=import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)"
py -3 -c "%CHK%" >nul 2>nul
if not errorlevel 1 (set "PY=py -3" & exit /b 0)
python -c "%CHK%" >nul 2>nul
if not errorlevel 1 (set "PY=python" & exit /b 0)
set "P312=%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
if not exist "%P312%" exit /b 0
"%P312%" -c "%CHK%" >nul 2>nul
if not errorlevel 1 set PY="%P312%"
exit /b 0

:nonet
echo.
echo Could not download Python. Check the internet connection, or install Python 3.10+
echo yourself from https://www.python.org/downloads/ (tick "Add python.exe to PATH"),
echo then run setup.bat again.
pause
exit /b 1

:fail
echo.
echo Python was installed but could not be found. Close this window, open a new one
echo (so the new PATH applies) and run setup.bat again.
pause
exit /b 1
