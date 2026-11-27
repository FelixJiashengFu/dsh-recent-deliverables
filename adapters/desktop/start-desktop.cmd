@echo off
cd /d "%~dp0"
node src\launch.mjs --always-on-top %*
