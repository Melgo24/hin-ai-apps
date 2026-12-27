# Creates a Desktop shortcut for Hong Kong Bus Stop Real-Time Desktop Widget
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Windows.Forms

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$vbsPath = Join-Path $scriptDir "啟動巴士小工具.vbs"
$icoPath = Join-Path $scriptDir "bus.ico"
$desktopDir = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktopDir "香港巴士站實時時間.lnk"

if (-not (Test-Path -LiteralPath $vbsPath)) {
    [System.Windows.Forms.MessageBox]::Show("找不到 啟動巴士小工具.vbs，請確保整個資料夾已完整解壓。", "建立桌面捷徑", [System.Windows.Forms.MessageBoxButtons]::OK, [System.Windows.Forms.MessageBoxIcon]::Error) | Out-Null
    exit 1
}

$wsh = New-Object -ComObject WScript.Shell
$sc = $wsh.CreateShortcut($shortcutPath)
$sc.TargetPath = "$env:WINDIR\System32\wscript.exe"
$sc.Arguments = "`"$vbsPath`""
$sc.WorkingDirectory = $scriptDir
$sc.Description = "香港巴士站實時到站時間桌面小工具（全港九巴／龍運）"
if (Test-Path -LiteralPath $icoPath) {
    $sc.IconLocation = "$icoPath,0"
}
$sc.Save()

[System.Windows.Forms.MessageBox]::Show("已喺桌面建立「香港巴士站實時時間」捷徑！`r`n以後直接雙擊桌面圖示即可開啟。", "建立成功", [System.Windows.Forms.MessageBoxButtons]::OK, [System.Windows.Forms.MessageBoxIcon]::Information) | Out-Null
