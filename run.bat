@echo off
rem SpaceCoffee-1 simulator: start the simulator; the browser opens when it is ready (close this window to stop).
rem All the work is in launcher.py; this only finds or fetches uv first (uv.bat). Phase 29: prints each step,
rem appends to logs\boot.txt, shows the error code on any failure (SC1_DEBUG=1: trace every command).
if defined SC1_DEBUG echo on
setlocal
cd /d "%~dp0" || goto :nodir
for %%I in ("%~dp0..") do set "SC1_HERE=%%~fI"
if not exist "%~dp0..\logs" mkdir "%~dp0..\logs" 2>nul
set "LOG=%~dp0..\logs\boot.txt"
call :log "---- run.bat in %CD% (Windows %PROCESSOR_ARCHITECTURE%)"
rem phase 29b: files from a downloaded ZIP carry the "Mark of the Web"; with Smart App Control on (new Windows 11
rem installs) Windows refuses to start such .bat files at all. Once this one runs, unblock the whole folder (once)
rem so the other scripts and the Desktop shortcut keep working.
rem (no ( ) block here: a folder name with a ")" in it, like "sc1sim-main (1)", would break it)
if exist "%~dp0..\.tools\unblocked" goto :unblocked
powershell -NoProfile -ExecutionPolicy Bypass -Command "Get-ChildItem -LiteralPath $env:SC1_HERE -Recurse -File -ErrorAction SilentlyContinue | Unblock-File -ErrorAction SilentlyContinue" 2>nul
if not exist "%~dp0..\.tools" mkdir "%~dp0..\.tools" 2>nul
>"%~dp0..\.tools\unblocked" echo %DATE% %TIME%
call :log "unblocked the downloaded files"
:unblocked
echo [1/2] Finding uv (the Python manager) ...
call "%~dp0uv.bat"
if errorlevel 1 goto :nouv
echo       uv: "%SC1_UV%"
call :log "uv: %SC1_UV%"
echo [2/2] Starting the launcher (the first start downloads Python 3.12 and the packages: a few minutes) ...
"%SC1_UV%" run --no-project --python 3.12 "%~dp0launcher.py" run %*
set "RC=%errorlevel%"
call :log "launcher exit code %RC%"
if "%RC%"=="0" exit /b 0
echo.
echo FAILED: the launcher stopped with error code %RC% (see the messages above; logs\boot.txt).
goto :end

:nouv
set "RC=2"
call :log "uv not available"
echo.
echo FAILED: uv could not be found or fetched (error code 2). Check the internet connection,
echo or install uv yourself: https://docs.astral.sh/uv/getting-started/installation/
goto :end

:nodir
set "RC=3"
echo FAILED: cannot open the folder %~dp0 (error code 3).

:end
if not defined SC1_WRAPPED pause
exit /b %RC%

:log
>>"%LOG%" echo %DATE% %TIME%  %~1
exit /b 0
