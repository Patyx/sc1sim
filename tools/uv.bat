@echo off
rem SpaceCoffee-1 simulator (phase 27): find uv and set SC1_UV for the calling script.
rem Order: .tools\uv.exe in this folder, then uv on PATH; else fetch uv into .tools (once,
rem about 20 MB, nothing installed system-wide and PATH unchanged). The Python that uv
rem downloads when needed also stays in .tools\python, so deleting the folder removes everything.
rem (phase 27b: this file is in tools\; .tools and .venv stay in the main folder)
rem (phase 29: says what it found or did, and the installer's error code)
if defined SC1_DEBUG echo on
for %%I in ("%~dp0..") do set "SC1_ROOT=%%~fI"
set "UV_PYTHON_INSTALL_DIR=%SC1_ROOT%\.tools\python"
set "UV_LINK_MODE=copy"
rem phase 33: trust the Windows certificate store too (antivirus or company proxies that inspect HTTPS)
set "UV_SYSTEM_CERTS=1"
call :find
if defined SC1_UV exit /b 0
where uv >nul 2>nul
if errorlevel 1 goto :fetch
for /f "delims=" %%i in ('where uv') do set "SC1_UV=%%i" & goto :found

:fetch
echo       uv not found: fetching it into "%SC1_ROOT%\.tools" ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$env:UV_INSTALL_DIR='%SC1_ROOT%\.tools'; $env:UV_NO_MODIFY_PATH='1'; $env:INSTALLER_NO_MODIFY_PATH='1'; [Net.ServicePointManager]::SecurityProtocol='Tls12'; irm https://astral.sh/uv/install.ps1 | iex"
set "PSRC=%errorlevel%"
call :find
if defined SC1_UV exit /b 0
echo.
echo       The uv installer finished with code %PSRC% but no uv.exe is in "%SC1_ROOT%\.tools".
echo       (Blocked download? Antivirus? Proxy?) The installer's own messages are above.
exit /b 1

:found
exit /b 0

:find
set "SC1_UV="
if exist "%SC1_ROOT%\.tools\uv.exe" set "SC1_UV=%SC1_ROOT%\.tools\uv.exe"
if not defined SC1_UV if exist "%SC1_ROOT%\.tools\bin\uv.exe" set "SC1_UV=%SC1_ROOT%\.tools\bin\uv.exe"
exit /b 0
