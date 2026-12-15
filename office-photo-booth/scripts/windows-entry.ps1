param([Parameter(Mandatory=$true)][ValidateSet('Start','Prepare')][string]$Mode)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$OutputEncoding = [Console]::OutputEncoding
$projectRoot = Split-Path -Parent $PSScriptRoot
. (Join-Path $PSScriptRoot 'windows-common.ps1')
try {
  Set-Location -LiteralPath $projectRoot
  $runtime = Find-BoothNode -ProjectRoot $projectRoot
  if ($null -eq $runtime) {
    Write-Host '未找到可用的 Node.js 22 或以上 Windows x64 版本。'
    Write-Host '請開啟官方下載頁，選 Windows Installer (.msi)、x64、LTS，保留 npm 及 Add to PATH 選項：'
    Write-Host 'https://nodejs.org/en/download'
    Write-Host '安裝完成後，關閉這個視窗，再重新雙擊「準備程式_負責人.bat」。'
    Write-Host '如使用免安裝 ZIP，請將整套 Node.js（包括 node.exe 及 node_modules/npm）放進 runtime 資料夾。'
    exit 1
  }
  Write-Host ('已找到 Node.js ' + $runtime.Version + '：' + $runtime.Path)
  # npm and its scripts must see the same resolved Node even if the parent PATH is stale.
  $env:PATH = (Split-Path -Parent $runtime.Path) + [IO.Path]::PathSeparator + $env:PATH
  if ($Mode -eq 'Prepare') {
    $npmCli = Find-BoothNpmCli -NodePath $runtime.Path
    if ($null -eq $npmCli) {
      Write-Host '已找到 Node.js，但缺少隨附的 npm。請重新安裝官方 Windows Installer，並保留 npm 選項。'
      Write-Host 'https://nodejs.org/en/download'
      Write-Host '如使用免安裝 ZIP，請解壓整套 Node.js 到 runtime，不能只放 node.exe。'
      exit 1
    }
    Write-Host '首次準備需要連接 npm 套件來源；活動期間啟動不需要上網。'
    & $runtime.Path $npmCli ci --include=dev --include=optional --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw '套件安裝未完成。請保留上方訊息給項目負責人檢查。' }
    & $runtime.Path $npmCli run build
    if ($LASTEXITCODE -ne 0) { throw '程式編譯未完成。請保留上方錯誤訊息。' }
    & $runtime.Path $npmCli test
    if ($LASTEXITCODE -ne 0) { throw '測試未通過。請保留上方錯誤訊息。' }
    Write-Host '準備完成！往後雙擊「啟動PhotoBooth.bat」即可使用。'
    exit 0
  }

  if (-not (Test-Path -LiteralPath (Join-Path $projectRoot 'dist/server/index.js'))) {
    throw '尚未編譯程式。請先雙擊「準備程式_負責人.bat」。'
  }
  & $runtime.Path -e "try { require('sharp'); } catch(e) { process.exit(1); }" 2>$null
  if ($LASTEXITCODE -ne 0) { throw 'Windows 圖片套件尚未準備好。請先雙擊「準備程式_負責人.bat」。' }
  if (Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue) {
    throw '8080 通訊埠已被使用。請先查看是否已有 Photo Booth 運行。'
  }
  $env:PHOTOBOOTH_PORT = '8080'
  $env:PHOTOBOOTH_DATA_DIR = Join-Path $projectRoot 'data'
  Write-Host 'Office Photo Booth V0.2 啟動中。活動期間請保持這個視窗開啟。'
  $openScript = Join-Path $PSScriptRoot 'open-console.ps1'
  Start-Process -FilePath (Join-Path $PSHOME 'powershell.exe') -WindowStyle Hidden -ArgumentList @(
    '-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $openScript + '"')
  )
  & $runtime.Path (Join-Path $projectRoot 'dist/server/index.js')
  $serverExit = $LASTEXITCODE
  Write-Host '程式已停止。未完成工作不會自動重印，請先檢查實際出紙。'
  exit $serverExit
} catch {
  Write-Host ('未能完成：' + $_.Exception.Message)
  exit 1
}
