@echo off
setlocal EnableExtensions DisableDelayedExpansion
powershell.exe -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0scripts\windows-entry.ps1" -Mode Prepare
set "BOOTH_EXIT=%ERRORLEVEL%"
pause
exit /b %BOOTH_EXIT%
