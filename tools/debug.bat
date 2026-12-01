@echo off
rem SpaceCoffee-1 simulator, Windows (phase 29): start with every command shown and the window kept open
rem afterwards, for a bug report. Copy the window text (right-click the title bar, Edit, Select All, Enter).
set "SC1_DEBUG=1"
set "SC1_WRAPPED=1"
echo ===== SpaceCoffee-1 debug start: %DATE% %TIME% in %~dp0 =====
ver
cmd /k ""%~dp0run.bat" %*"
