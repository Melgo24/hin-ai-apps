@echo off
chcp 65001 >nul
cd /d "%~dp0"
set NODE_EXE=node
where node >nul 2>nul
if errorlevel 1 (
  if exist "%LOCALAPPDATA%\hermes\node\node.exe" (
    set "NODE_EXE=%LOCALAPPDATA%\hermes\node\node.exe"
  )
)
"%NODE_EXE%" "%~dp0server.js"
pause
