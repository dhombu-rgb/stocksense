@echo off
title StockSense Server
cd /d "%~dp0"
set PATH=C:\Program Files\nodejs;%PATH%
if not exist dist (
  echo Building StockSense frontend...
  call npm.cmd run build
)
echo Starting StockSense at http://localhost:3001 ...
start "" http://localhost:3001
node server/index.js
pause
