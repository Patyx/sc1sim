@echo off
rem SpaceCoffee-1 simulator, Windows: double-click to start. The first start sets everything up
rem (uv, Python, packages, map tiles) and puts an SC1-Sim shortcut with the SC-1 icon on the
rem Desktop. Setup, build and export are in tools\. Phase 29: never closes silently - any failure
rem stops here with its error code (the work runs in a child cmd, so even a crashed script is caught);
rem tools\debug.bat traces every step for a bug report; every start appends to logs\boot.txt.
setlocal
title SpaceCoffee-1 simulator
set "HERE=%~dp0"
if not "%HERE:\AppData\Local\Temp\=%"=="%HERE%" goto :inzip
if not exist "%HERE%tools\run.bat" goto :missing
if not exist "%HERE%tools\launcher.py" goto :missing
echo SpaceCoffee-1 simulator - starting from %HERE%
set "SC1_WRAPPED=1"
cmd /c ""%HERE%tools\run.bat" %*"
set "RC=%errorlevel%"
if "%RC%"=="0" exit /b 0
echo.
echo ============================================================================
echo  The simulator stopped with error code %RC%.
echo  What happened is in the messages above and in logs\boot.txt (and logs\run-*.txt).
echo  For a step-by-step trace: run tools\debug.bat and send its window text.
echo ============================================================================
pause
exit /b %RC%

:inzip
echo.
echo This was started from inside the ZIP file (a temporary copy of this one file).
echo Extract the ZIP first: right-click it, "Extract All...", then start
echo SC1-Sim_Windows.bat in the extracted folder.
echo.
pause
exit /b 1

:missing
echo.
echo tools\run.bat or tools\launcher.py is missing next to this file:
echo   %HERE%
echo Extract the whole ZIP (right-click, "Extract All...") and start SC1-Sim_Windows.bat
echo from the extracted folder.
echo.
pause
exit /b 1
