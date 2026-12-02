# SpaceCoffee-1 simulator (phase 27): find uv and set SC1_UV for the calling script (sourced
# from tools/; .tools and .venv stay in the main folder). Order: .tools/uv here, then uv on PATH; else fetch uv into .tools
# (once, about 20 MB, nothing installed system-wide and PATH unchanged). The Python that uv
# downloads when needed also stays in .tools/python, so deleting the folder removes everything.
SC1_ROOT="$(cd .. && pwd)"
UV_PYTHON_INSTALL_DIR="$SC1_ROOT/.tools/python"
export UV_PYTHON_INSTALL_DIR
# phase 33: trust the system certificate store too (antivirus or company proxies that inspect HTTPS)
UV_SYSTEM_CERTS=1
export UV_SYSTEM_CERTS
sc1_find_uv() {
    SC1_UV=""
    for c in "$SC1_ROOT/.tools/uv" "$SC1_ROOT/.tools/bin/uv"; do
        if [ -x "$c" ]; then SC1_UV="$c"; return 0; fi
    done
    if command -v uv >/dev/null 2>&1; then SC1_UV="$(command -v uv)"; return 0; fi
    return 1
}
if ! sc1_find_uv; then
    echo "Fetching uv (the Python manager) into .tools ..."
    if command -v curl >/dev/null 2>&1; then
        curl -LsSf https://astral.sh/uv/install.sh | env UV_INSTALL_DIR="$SC1_ROOT/.tools" UV_NO_MODIFY_PATH=1 INSTALLER_NO_MODIFY_PATH=1 sh
    elif command -v wget >/dev/null 2>&1; then
        wget -qO- https://astral.sh/uv/install.sh | env UV_INSTALL_DIR="$SC1_ROOT/.tools" UV_NO_MODIFY_PATH=1 INSTALLER_NO_MODIFY_PATH=1 sh
    else
        echo "FAILED: neither curl nor wget is installed; install one of them and run this again."
        return 1 2>/dev/null || exit 1
    fi
    if ! sc1_find_uv; then
        echo "FAILED: could not fetch uv. Check the internet connection and run this again."
        echo "(Or install uv yourself: https://docs.astral.sh/uv/getting-started/installation/ )"
        return 1 2>/dev/null || exit 1
    fi
fi
export SC1_UV
