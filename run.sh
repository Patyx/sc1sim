#!/bin/sh
# SpaceCoffee-1 simulator: start the simulator; the browser opens when it is ready (Ctrl+C to stop).
# All the work is in launcher.py; this only finds or fetches uv first (scripts/uv.sh).
cd "$(dirname "$0")" || exit 1
. ./scripts/uv.sh || exit 1
exec "$SC1_UV" run --no-project --python 3.12 --quiet launcher.py run "$@"
