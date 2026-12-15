$ErrorActionPreference = 'Stop'
$url = 'http://127.0.0.1:8080'
$ready = $false
for ($attempt = 0; $attempt -lt 30; $attempt++) {
  try {
    $state = Invoke-RestMethod -Uri "$url/api/state" -TimeoutSec 1
    if ($state.version -eq '0.2.0') { $ready = $true; break }
  } catch { }
  Start-Sleep -Milliseconds 500
}
if (-not $ready) { Write-Host '工作站未能啟動，請查看啟動視窗。'; exit 1 }
$candidates = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$browser = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($browser) { Start-Process -FilePath $browser -ArgumentList "--app=$url" }
else { Start-Process $url }
