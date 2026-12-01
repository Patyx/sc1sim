#!/bin/bash
# SpaceCoffee-1 simulator, macOS: double-click in Finder to set up (also repairs and updates). (A downloaded copy may need
# right-click > Open the first time, or: chmod +x *.command *.sh in Terminal.)
cd "$(dirname "$0")" || exit 1
/bin/sh ./setup.sh
echo
read -r -p "Press Enter to close this window." _
