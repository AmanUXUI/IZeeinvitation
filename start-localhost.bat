@echo off
title IZee Graduation Day 2026 - localhost
cd /d "%~dp0"
echo.
echo  IZee Graduation Day 2026 invite
echo  Opening http://localhost:5500  (close this window to stop)
echo.
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5500
  python -m http.server 5500
  goto :eof
)
where py >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5500
  py -m http.server 5500
  goto :eof
)
where npx >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5500
  npx --yes serve -l 5500 .
  goto :eof
)
echo  Python / Node not found. Opening the file directly instead...
start "" "%~dp0index.html"
pause
