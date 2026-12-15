param([string]$NodePath, [string]$ProjectRoot)
$ErrorActionPreference = 'Stop'
. (Join-Path $ProjectRoot 'scripts/windows-common.ps1')
$testRoot = Join-Path ([System.IO.Path]::GetTempPath()) ('booth startup ' + [Guid]::NewGuid().ToString())
function Assert-Equal($Actual, $Expected, [string]$Message) {
  if ($Actual -ne $Expected) { throw "$Message - expected [$Expected], got [$Actual]" }
}
try {
  $project = Join-Path $testRoot 'Project With Spaces'
  $programFiles = Join-Path $testRoot 'Program Files'
  New-Item -ItemType Directory -Path $project -Force | Out-Null
  $env:PATH = ''
  $env:ProgramFiles = $programFiles
  $env:ProgramW6432 = ''
  ${env:ProgramFiles(x86)} = ''
  $env:LOCALAPPDATA = ''
  Assert-Equal (Find-BoothNode -ProjectRoot $project) $null 'No runtime must return no match'

  $installedDir = Join-Path $programFiles 'nodejs'
  New-Item -ItemType Directory -Path $installedDir -Force | Out-Null
  $installedNode = Join-Path $installedDir 'node.exe'
  Copy-Item -LiteralPath $NodePath -Destination $installedNode
  $runtime = Find-BoothNode -ProjectRoot $project
  Assert-Equal $runtime.Path $installedNode 'Find standard installation even with no PATH'
  Assert-Equal $runtime.Arch 'x64' 'Runtime architecture'
  if ($runtime.Major -lt 22) { throw 'Runtime version must be at least 22' }

  Assert-Equal (Find-BoothNpmCli -NodePath $runtime.Path) $null 'Bare runtime has no npm'
  $npmDir = Join-Path $installedDir 'node_modules/npm/bin'
  New-Item -ItemType Directory -Path $npmDir -Force | Out-Null
  $npmCli = Join-Path $npmDir 'npm-cli.js'
  # Run a real JS file through the discovered Node executable; this exercises paths
  # with spaces without needing the npm registry or shell command interpolation.
  [System.IO.File]::WriteAllText($npmCli, 'console.log("npm-cli fixture executed");')
  $foundCli = Find-BoothNpmCli -NodePath $runtime.Path
  Assert-Equal $foundCli $npmCli 'Find npm next to resolved Node'
  $output = & $runtime.Path $foundCli
  Assert-Equal $LASTEXITCODE 0 'Execute npm entry path'
  Assert-Equal $output 'npm-cli fixture executed' 'Execute real JS through resolved Node'

  $portableDir = Join-Path $project 'runtime'
  New-Item -ItemType Directory -Path $portableDir -Force | Out-Null
  $portableNode = Join-Path $portableDir 'node.exe'
  Copy-Item -LiteralPath $NodePath -Destination $portableNode
  Assert-Equal (Find-BoothNode -ProjectRoot $project).Path $portableNode 'Portable runtime takes precedence'
  Remove-Item -LiteralPath $portableNode
  Assert-Equal (Find-BoothNode -ProjectRoot $project).Path $installedNode 'Installed fallback remains available'
  Write-Output 'Runtime discovery checks passed'
} finally {
  if (Test-Path -LiteralPath $testRoot) { Remove-Item -LiteralPath $testRoot -Recurse -Force }
}
