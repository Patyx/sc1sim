@echo off
rem SpaceCoffee-1 simulator: setup on this computer (also repairs and updates). Needs internet the first time.
rem All the work is in launcher.py; this only finds or fetches uv first (scripts\uv.bat).
setlocal
cd /d "%~dp0"
call "%~dp0scripts\uv.bat"
if errorlevel 1 (pause & exit /b 1)
"%SC1_UV%" run --no-project --python 3.12 --quiet "%~dp0launcher.py" setup %*
set "RC=%errorlevel%"
pause
exit /b %RC%
