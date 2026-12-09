# Creates a Desktop shortcut for Tsing Fat TV Dashboard Player
$ErrorActionPreference = "Stop"

$dir = $PSScriptRoot
$vbsPath = Join-Path $dir "啟動電視看板播放器.vbs"
$icoPath = Join-Path $dir "tv.ico"
$desktop = [Environment]::GetFolderPath("Desktop")
$lnkPath = Join-Path $desktop "青發街電視看板播放器.lnk"

$wsh = New-Object -ComObject WScript.Shell
$sc = $wsh.CreateShortcut($lnkPath)
$sc.TargetPath = "wscript.exe"
$sc.Arguments = '"' + $vbsPath + '"'
$sc.WorkingDirectory = $dir
$sc.Description = "青發街簡約公屋電視看板專用播放器（鎖定第 2 個 Mon＋防熄 Mon＋主 Mon 即時監控）"
if (Test-Path $icoPath) {
    $sc.IconLocation = "$icoPath,0"
}
$sc.Save()

Add-Type -AssemblyName PresentationFramework
[System.Windows.MessageBox]::Show(
    "已喺桌面建立「青發街電視看板播放器」捷徑！`r`n日後直接雙擊桌面圖示即可一鍵喺第 2 個 Mon 長開活動看板。",
    "捷徑建立完成",
    [System.Windows.MessageBoxButton]::OK,
    [System.Windows.MessageBoxImage]::Information
) | Out-Null
