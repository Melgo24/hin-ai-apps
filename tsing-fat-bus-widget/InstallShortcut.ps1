# Generates a crisp bus.ico icon and creates a Windows Desktop shortcut for 青發街巴士時間
param(
    [switch]$Silent
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Windows.Forms

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$vbsPath = Join-Path $scriptDir "啟動巴士小工具.vbs"
$icoPath = Join-Path $scriptDir "bus.ico"

function New-PngBusIconFile {
    param([string]$OutputPath)

    $size = 64
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
        $g.Clear([System.Drawing.Color]::Transparent)

        # Crimson rounded circle badge
        $bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 211, 47, 47))
        $g.FillEllipse($bgBrush, 2, 2, 60, 60)
        $bgBrush.Dispose()

        # White bus silhouette
        $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
        $g.FillRectangle($whiteBrush, 16, 15, 32, 28)

        # Dark windshield
        $winBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 22, 28, 39))
        $g.FillRectangle($winBrush, 20, 19, 24, 12)
        $winBrush.Dispose()

        # Headlights
        $lampBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
        $g.FillEllipse($lampBrush, 19, 34, 6, 6)
        $g.FillEllipse($lampBrush, 39, 34, 6, 6)
        $lampBrush.Dispose()

        # Wheels
        $g.FillRectangle($whiteBrush, 19, 43, 7, 5)
        $g.FillRectangle($whiteBrush, 38, 43, 7, 5)
        $whiteBrush.Dispose()

        # Encode as PNG wrapped inside standard Vista/Win10/Win11 .ico container
        $pngStream = New-Object System.IO.MemoryStream
        try {
            $bmp.Save($pngStream, [System.Drawing.Imaging.ImageFormat]::Png)
            $pngBytes = $pngStream.ToArray()

            $icoStream = New-Object System.IO.MemoryStream
            $bw = New-Object System.IO.BinaryWriter($icoStream)
            try {
                # ICONDIR header (6 bytes)
                $bw.Write([UInt16]0)        # Reserved
                $bw.Write([UInt16]1)        # Type: 1 = ICO
                $bw.Write([UInt16]1)        # Image count: 1

                # ICONDIRENTRY (16 bytes)
                $bw.Write([Byte]$size)      # Width (64)
                $bw.Write([Byte]$size)      # Height (64)
                $bw.Write([Byte]0)          # Color count
                $bw.Write([Byte]0)          # Reserved
                $bw.Write([UInt16]1)        # Color planes
                $bw.Write([UInt16]32)       # Bits per pixel
                $bw.Write([UInt32]$pngBytes.Length) # Image byte size
                $bw.Write([UInt32]22)       # Offset (6 + 16)

                # PNG payload
                $bw.Write($pngBytes)
                $bw.Flush()
                [System.IO.File]::WriteAllBytes($OutputPath, $icoStream.ToArray())
            } finally {
                $bw.Dispose()
                $icoStream.Dispose()
            }
        } finally {
            $pngStream.Dispose()
        }
    } finally {
        $g.Dispose()
        $bmp.Dispose()
    }
}

New-PngBusIconFile -OutputPath $icoPath

$desktopDir = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktopDir "青發街巴士時間.lnk"

$wsh = New-Object -ComObject WScript.Shell
$sc = $wsh.CreateShortcut($shortcutPath)
$sc.TargetPath = "$env:WINDIR\System32\wscript.exe"
$sc.Arguments = "`"$vbsPath`""
$sc.WorkingDirectory = $scriptDir
$sc.IconLocation = "$icoPath,0"
$sc.Description = "青發街簡約公屋巴士站實時開車時間"
$sc.Save()

if (-not $Silent) {
    [System.Windows.Forms.MessageBox]::Show(
        "已喺桌面建立「青發街巴士時間」捷徑！`r`n`r`n以後雙擊桌面圖示就可以直接開啟小工具，亦可以喺右下角系統列圖示右鍵開啟「開機自動啟動」。",
        "青發街巴士時間",
        [System.Windows.Forms.MessageBoxButtons]::OK,
        [System.Windows.Forms.MessageBoxIcon]::Information
    ) | Out-Null
}
