#!/bin/sh
# SpaceCoffee-1 simulator: portable zip of this folder in export/.
# All the work is in launcher.py; this only finds or fetches uv first (uv.sh).
cd "$(dirname "$0")" || exit 1
. ./uv.sh || exit 1
exec "$SC1_UV" run --no-project --python 3.12 --quiet launcher.py export "$@"
