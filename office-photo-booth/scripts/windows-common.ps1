function Find-BoothNode {
  param([Parameter(Mandatory=$true)][string]$ProjectRoot)
  $candidates = @((Join-Path $ProjectRoot 'runtime/node.exe'))
  foreach ($commandName in @('node.exe', 'node')) {
    $commands = @(Get-Command $commandName -CommandType Application -ErrorAction SilentlyContinue)
    foreach ($command in $commands) { $candidates += $command.Source }
  }
  foreach ($folder in @($env:ProgramW6432, $env:ProgramFiles, ${env:ProgramFiles(x86)})) {
    if (-not [string]::IsNullOrWhiteSpace($folder)) { $candidates += Join-Path $folder 'nodejs/node.exe' }
  }
  if (-not [string]::IsNullOrWhiteSpace($env:LOCALAPPDATA)) {
    $candidates += Join-Path $env:LOCALAPPDATA 'Programs/nodejs/node.exe'
  }
  $seen = @{}
  foreach ($candidate in $candidates) {
    if ($seen.ContainsKey($candidate)) { continue }
    $seen[$candidate] = $true
    if (-not (Test-Path -LiteralPath $candidate -PathType Leaf)) { continue }
    try {
      $details = & $candidate -p 'JSON.stringify({version:process.versions.node,arch:process.arch})' 2>$null
      if ($LASTEXITCODE -ne 0) { continue }
      $info = ($details -join '') | ConvertFrom-Json
      $major = [int]($info.version.Split('.')[0])
      if ($major -ge 22 -and $info.arch -eq 'x64') {
        return [PSCustomObject]@{ Path = $candidate; Version = $info.version; Major = $major; Arch = $info.arch }
      }
    } catch { continue }
  }
  return $null
}

function Find-BoothNpmCli {
  param([Parameter(Mandatory=$true)][string]$NodePath)
  $cli = Join-Path (Split-Path -Parent $NodePath) 'node_modules/npm/bin/npm-cli.js'
  if (Test-Path -LiteralPath $cli -PathType Leaf) { return $cli }
  return $null
}
