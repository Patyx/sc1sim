@echo off
rem SpaceCoffee-1 simulator: portable zip of this folder in export\ (scripts/export_zip.py).
rem All the work is in launcher.py; this only finds or fetches uv first (scripts\uv.bat).
setlocal
cd /d "%~dp0"
call "%~dp0scripts\uv.bat"
if errorlevel 1 (pause & exit /b 1)
"%SC1_UV%" run --no-project --python 3.12 --quiet "%~dp0launcher.py" export %*
set "RC=%errorlevel%"
pause
exit /b %RC%
