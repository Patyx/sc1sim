# SpaceCoffee-1 simulator installer for Windows (phase 30). In PowerShell:
#
#     irm https://github.com/Patyx/sc1sim/raw/main/install.ps1 | iex
#
# Downloads the latest version into %LOCALAPPDATA%\Programs\SC1-Sim (or $env:SC1_DIR), runs the
# normal setup (uv, Python 3.12, packages, map tiles, Desktop shortcut) and starts the simulator.
# Run it again to update: code is replaced, saves / runs / logs / settings are kept. Nothing needs
# admin rights. Files fetched this way carry no "downloaded from the internet" mark, so Smart App
# Control does not block the scripts (the ZIP + SC1-Sim_Windows.bat route still works too).
# $env:SC1_NO_START = 1: install only.

& {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'          # Invoke-WebRequest is very slow with a progress bar
    $repo = 'Patyx/sc1sim'
    $branch = 'main'
    $dir = if ($env:SC1_DIR) { $env:SC1_DIR } else { Join-Path $env:LOCALAPPDATA 'Programs\SC1-Sim' }
    $tmp = Join-Path ([IO.Path]::GetTempPath()) ('sc1sim-' + [guid]::NewGuid().ToString('N'))

    function Fail($msg, $hint) {
        Write-Host ''
        Write-Host "FAILED: $msg" -ForegroundColor Red
        if ($hint) { Write-Host "  $hint" }
        Write-Host '  Run the same command again to retry. Install log: the messages above.'
    }

    Write-Host 'SpaceCoffee-1 simulator installer' -ForegroundColor Cyan
    Write-Host "  folder: $dir"
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        New-Item -ItemType Directory -Force -Path $tmp | Out-Null

        Write-Host '[1/3] Downloading the latest version ...' -ForegroundColor Cyan
        $zip = Join-Path $tmp 'sc1sim.zip'
        Invoke-WebRequest "https://github.com/$repo/archive/refs/heads/$branch.zip" -OutFile $zip -UseBasicParsing
        Expand-Archive -LiteralPath $zip -DestinationPath $tmp -Force
        $src = Get-ChildItem -LiteralPath $tmp -Directory | Select-Object -First 1
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
        # robocopy merges into the folder: new code over old, the user's saves, runs, logs, .venv stay
        robocopy $src.FullName $dir /E /NFL /NDL /NJH /NJS /NP | Out-Null
        if ($LASTEXITCODE -ge 8) { Fail "copying into $dir failed (robocopy code $LASTEXITCODE)." 'Is the folder open in another program, or the simulator still running?'; return }
        Write-Host "      OK  $dir" -ForegroundColor Green

        Write-Host '[2/3] Setup: uv, Python 3.12, packages, map tiles, Desktop shortcut ...' -ForegroundColor Cyan
        $env:UV_PYTHON_INSTALL_DIR = Join-Path $dir '.tools\python'
        $env:UV_LINK_MODE = 'copy'
        $env:UV_SYSTEM_CERTS = '1'   # trust the Windows certificate store too (antivirus or company proxies that inspect HTTPS)
        $uv = @((Join-Path $dir '.tools\uv.exe'), (Join-Path $dir '.tools\bin\uv.exe')) | Where-Object { Test-Path $_ } | Select-Object -First 1
        if (-not $uv) { $c = Get-Command uv -ErrorAction SilentlyContinue; if ($c) { $uv = $c.Source } }
        if (-not $uv) {
            Write-Host '      fetching uv (the Python manager) ...'
            $env:UV_INSTALL_DIR = Join-Path $dir '.tools'
            $env:UV_NO_MODIFY_PATH = '1'
            $env:INSTALLER_NO_MODIFY_PATH = '1'
            # in its own PowerShell, so nothing in the uv installer can end this session
            powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://astral.sh/uv/install.ps1 | iex"
            $uv = @((Join-Path $dir '.tools\uv.exe'), (Join-Path $dir '.tools\bin\uv.exe')) | Where-Object { Test-Path $_ } | Select-Object -First 1
            if (-not $uv) { Fail 'uv could not be fetched.' 'Check the internet connection (a proxy or antivirus may block astral.sh).'; return }
        }
        $env:SC1_UV = $uv
        & $uv run --no-project --python 3.12 (Join-Path $dir 'tools\launcher.py') setup
        if ($LASTEXITCODE -ne 0) { Fail "setup stopped with code $LASTEXITCODE (see above)." 'If Windows blocked uv.exe or python.exe (Smart App Control), the block is listed in Windows Security, Protection history.'; return }

        Write-Host '[3/3] Done.' -ForegroundColor Green
        Write-Host '      Start it any time with the SC1-Sim shortcut on the Desktop, or SC1-Sim_Windows.bat in the folder.'
        Write-Host '      Update: run the same install command again.'
        if (-not $env:SC1_NO_START) {
            Write-Host '      Starting the simulator in its own window ...'
            Start-Process -FilePath (Join-Path $dir 'SC1-Sim_Windows.bat') -WorkingDirectory $dir
        }
    }
    catch {
        Fail $_.Exception.Message 'Check the internet connection and that the folder above is writable.'
    }
    finally {
        Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
    }
}
