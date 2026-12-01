#!/bin/sh
# SpaceCoffee-1 simulator, Linux: start the simulator (the first start also runs setup).
# Setup, build and export are in tools/.
cd "$(dirname "$0")/tools" || exit 1
exec /bin/sh ./run.sh "$@"
