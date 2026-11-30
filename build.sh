#!/bin/sh
# SpaceCoffee-1 simulator: rebuild the browser interface (frontend/dist). Needs Node.js 18+; only for development.
# All the work is in launcher.py; this only finds or fetches uv first (scripts/uv.sh).
cd "$(dirname "$0")" || exit 1
. ./scripts/uv.sh || exit 1
exec "$SC1_UV" run --no-project --python 3.12 --quiet launcher.py build "$@"
