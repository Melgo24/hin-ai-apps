@echo off
chcp 65001 >nul
cd /d "%~dp0"
set NODE_EXE=node
where node >nul 2>nul
if errorlevel 1 (
  if exist "C:\Users\Hin\AppData\Local\hermes\node\node.exe" (
    set "NODE_EXE=C:\Users\Hin\AppData\Local\hermes\node\node.exe"
  )
)
"%NODE_EXE%" "%~dp0server.js"
pause
