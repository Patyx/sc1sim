#!/bin/bash
# SpaceCoffee-1 simulator, macOS: double-click in Finder to start (the first start also runs
# setup). A downloaded copy may need right-click > Open the first time, or in Terminal:
# chmod +x SC1-Sim_Mac.command tools/*.sh tools/*.command
cd "$(dirname "$0")/tools" || exit 1
/bin/sh ./run.sh
echo
read -r -p "Press Enter to close this window." _
