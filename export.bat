@echo off
rem SpaceCoffee-1 simulator: build a portable copy as a zip in export\
rem (code, config, built frontend, textures; no .venv, saves or runs). See scripts\export_zip.py.
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" (set "PY=.venv\Scripts\python.exe") else (
    where py >nul 2>nul
    if not errorlevel 1 (set "PY=py -3") else (set "PY=python")
)
%PY% scripts\export_zip.py
if errorlevel 1 (
    echo.
    echo Export FAILED.
) else (
    echo.
    echo Done. Copy the zip from the export folder; on the other computer unzip it and run setup.bat.
)
pause
