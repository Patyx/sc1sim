#!/bin/sh
# SpaceCoffee-1 simulator installer for macOS and Linux (phase 30). In a terminal:
#
#     curl -LsSf https://github.com/Patyx/sc1sim/raw/main/install.sh | sh
#
# Downloads the latest version into ~/Applications/SC1-Sim (macOS) or ~/.local/share/sc1-sim
# (Linux), or $SC1_DIR; runs the normal setup (uv, Python 3.12, packages, map tiles) and starts the
# simulator. Run it again to update: code is replaced, saves / runs / logs / settings are kept.
# No sudo. Files fetched this way carry no quarantine flag, so macOS opens the .command files.
# SC1_NO_START=1: install only.

# everything is in a function called on the last line, so a cut-off download runs nothing
sc1_install() {
    set -eu
    REPO=Patyx/sc1sim
    BRANCH=main
    case "$(uname -s)" in
        Darwin) DEF="$HOME/Applications/SC1-Sim" ;;
        *) DEF="${XDG_DATA_HOME:-$HOME/.local/share}/sc1-sim" ;;
    esac
    DIR="${SC1_DIR:-$DEF}"
    fail() { printf '\nFAILED: %s\n  Run the same command again to retry.\n' "$1" >&2; exit 1; }
    fetch() {
        if command -v curl >/dev/null 2>&1; then curl -LsSf "$1"
        elif command -v wget >/dev/null 2>&1; then wget -qO- "$1"
        else fail "neither curl nor wget is installed."
        fi
    }

    echo "SpaceCoffee-1 simulator installer"
    echo "  folder: $DIR"
    echo "[1/3] Downloading the latest version ..."
    mkdir -p "$DIR" || fail "cannot create $DIR"
    # extracted over the folder: new code over old, the user's saves, runs, logs, .venv stay
    fetch "https://github.com/$REPO/archive/refs/heads/$BRANCH.tar.gz" | tar -xz -C "$DIR" --strip-components=1 \
        || fail "download or unpacking failed (internet connection?)"
    chmod +x "$DIR"/SC1-Sim_Linux.sh "$DIR"/SC1-Sim_Mac.command "$DIR"/tools/*.sh "$DIR"/tools/*.command 2>/dev/null || true
    echo "      OK  $DIR"

    echo "[2/3] Setup: uv, Python 3.12, packages, map tiles ..."
    (cd "$DIR/tools" && sh ./setup.sh </dev/null) || fail "setup stopped (see the messages above)"

    if [ "$(uname -s)" = Linux ] && [ -d "${XDG_DATA_HOME:-$HOME/.local/share}" ]; then
        APPS="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
        mkdir -p "$APPS" && cat > "$APPS/sc1-sim.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=SC1-Sim
Comment=SpaceCoffee-1 simulator
Exec="$DIR/SC1-Sim_Linux.sh"
Path=$DIR
Terminal=true
Categories=Science;Education;
EOF
        START="SC1-Sim in the applications menu, or $DIR/SC1-Sim_Linux.sh"
    else
        START="open \"$DIR/SC1-Sim_Mac.command\" (or double-click it in Finder)"
    fi
    echo "[3/3] Done."
    echo "      Start it any time with: $START"
    echo "      Update: run the same install command again."
    if [ -z "${SC1_NO_START:-}" ]; then
        echo "      Starting the simulator (Ctrl+C to stop) ..."
        cd "$DIR/tools" && exec sh ./run.sh </dev/null
    fi
}

sc1_install "$@"
