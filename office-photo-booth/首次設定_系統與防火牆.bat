@echo off
setlocal DisableDelayedExpansion
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\mobile-firewall.ps1"
set "BOOTH_EXIT=%ERRORLEVEL%"
pause
exit /b %BOOTH_EXIT%
