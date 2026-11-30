@echo off
rem SpaceCoffee-1 simulator: start the simulator; the browser opens when it is ready (close this window to stop).
rem All the work is in launcher.py; this only finds or fetches uv first (scripts\uv.bat).
setlocal
cd /d "%~dp0"
call "%~dp0scripts\uv.bat"
if errorlevel 1 (pause & exit /b 1)
"%SC1_UV%" run --no-project --python 3.12 --quiet "%~dp0launcher.py" run %*
set "RC=%errorlevel%"
if not "%RC%"=="0" pause
exit /b %RC%
