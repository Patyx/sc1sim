@echo off
rem SpaceCoffee-1 simulator, Windows: double-click to start. The first start sets everything up
rem (uv, Python, packages, map tiles) and puts an SC1-Sim shortcut with the SC-1 icon on the
rem Desktop. Setup, build and export are in tools\.
call "%~dp0tools\run.bat" %*
