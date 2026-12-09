# Tsing Fat TV Dashboard Dedicated Player (Windows 10/11 Native WPF + Win32)
# - Runs dashboard in an isolated Chromium kiosk process locked to Monitor 2
# - Prevents display sleep / screen-off via SetThreadExecutionState while active
# - Shows a live Monitor-2 thumbnail preview and one-click controls on Monitor 1

param(
    [switch]$AllowSingleScreenTest
)

$ErrorActionPreference = "Stop"

# Ensure STA apartment state for WPF
if ([System.Threading.Thread]::CurrentThread.ApartmentState -ne [System.Threading.ApartmentState]::STA) {
    $psArgs = @("-NoProfile", "-STA", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-File", $PSCommandPath)
    if ($AllowSingleScreenTest) { $psArgs += "-AllowSingleScreenTest" }
    Start-Process -FilePath "powershell.exe" -ArgumentList $psArgs
    exit 0
}

Add-Type -AssemblyName PresentationFramework
Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

. (Join-Path $PSScriptRoot "TvPlayerLogic.ps1")

# Cleanly replace any prior stuck TvPlayer.ps1 instance so double-clicking always brings up a fresh visible panel
try {
    $oldInstances = Get-CimInstance Win32_Process -Filter "Name = 'powershell.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -and ($_.CommandLine -match 'TvPlayer\.ps1') }
    foreach ($oldP in $oldInstances) {
        try { Stop-Process -Id ([int]$oldP.ProcessId) -Force -ErrorAction SilentlyContinue } catch {}
    }
    if ($oldInstances) { Start-Sleep -Milliseconds 300 }
} catch {}

# Single-instance guard
$createdNew = $false
$script:AppMutex = New-Object System.Threading.Mutex($true, "Local\TsingFatTvDashboardPlayer_v2", [ref]$createdNew)
if (-not $createdNew) {
    [System.Windows.MessageBox]::Show(
        "「青發街電視看板專用播放器」已經喺背景運作中！請檢查主螢幕角落或工作列。",
        "青發街電視看板專用播放器",
        [System.Windows.MessageBoxButton]::OK,
        [System.Windows.MessageBoxImage]::Information
    ) | Out-Null
    exit 0
}

# Win32 Keep-Awake & Window Positioning helpers
if (-not ("TvPlayerWin32" -as [type])) {
    Add-Type -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;

public static class TvPlayerWin32 {
    public const uint ES_CONTINUOUS       = 0x80000000;
    public const uint ES_SYSTEM_REQUIRED  = 0x00000001;
    public const uint ES_DISPLAY_REQUIRED = 0x00000002;

    public static readonly IntPtr HWND_TOPMOST   = new IntPtr(-1);
    public static readonly IntPtr HWND_NOTOPMOST = new IntPtr(-2);
    public const uint SWP_NOACTIVATE = 0x0010;
    public const uint SWP_SHOWWINDOW = 0x0040;
    public const int  SW_RESTORE     = 9;

    public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern uint SetThreadExecutionState(uint esFlags);

    [DllImport("user32.dll")]
    public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

    [DllImport("user32.dll")]
    public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

    [DllImport("user32.dll")]
    public static extern bool IsWindowVisible(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool IsIconic(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

    [DllImport("user32.dll", SetLastError = true)]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

    [DllImport("user32.dll")]
    public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);

    [StructLayout(LayoutKind.Sequential)]
    public struct RECT {
        public int Left;
        public int Top;
        public int Right;
        public int Bottom;
    }

    public static IntPtr FindMainWindowForPids(uint[] pids) {
        if (pids == null || pids.Length == 0) return IntPtr.Zero;
        HashSet<uint> set = new HashSet<uint>(pids);
        IntPtr found = IntPtr.Zero;
        int bestArea = 0;

        EnumWindows(delegate (IntPtr hWnd, IntPtr lParam) {
            if (!IsWindowVisible(hWnd)) return true;
            uint pid;
            GetWindowThreadProcessId(hWnd, out pid);
            if (!set.Contains(pid)) return true;
            RECT r;
            if (GetWindowRect(hWnd, out r)) {
                int area = Math.Max(0, r.Right - r.Left) * Math.Max(0, r.Bottom - r.Top);
                if (area > bestArea) {
                    bestArea = area;
                    found = hWnd;
                }
            }
            return true;
        }, IntPtr.Zero);

        return found;
    }

    public static bool SnapWindowToRect(IntPtr hWnd, int x, int y, int w, int h, bool topmost) {
        if (hWnd == IntPtr.Zero) return false;
        if (IsIconic(hWnd)) {
            ShowWindow(hWnd, SW_RESTORE);
        }
        return SetWindowPos(
            hWnd,
            topmost ? HWND_TOPMOST : HWND_NOTOPMOST,
            x, y, w, h,
            SWP_NOACTIVATE | SWP_SHOWWINDOW
        );
    }
}
"@
}

$script:DefaultBoardUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/"
$script:AppDataDir = Join-Path $env:LOCALAPPDATA "TsingFatTvPlayer"
$script:ProfileDir = Join-Path $script:AppDataDir "KioskProfile"
$script:ConfigPath = Join-Path $script:AppDataDir "config.json"

if (-not (Test-Path $script:AppDataDir)) {
    New-Item -ItemType Directory -Path $script:AppDataDir -Force | Out-Null
}
if (-not (Test-Path $script:ProfileDir)) {
    New-Item -ItemType Directory -Path $script:ProfileDir -Force | Out-Null
}

$script:Config = Load-TvPlayerConfig -ConfigPath $script:ConfigPath -DefaultUrl $script:DefaultBoardUrl
$script:BrowserProc = $null
$script:PlaybackDesired = [bool]$script:Config.autoStartPlayback
$script:IsClosing = $false
$script:LastSnapKey = ""

function Find-ChromiumExecutable {
    $candidates = @(
        (Join-Path ${env:ProgramFiles(x86)} "Microsoft\Edge\Application\msedge.exe"),
        (Join-Path $env:ProgramFiles "Microsoft\Edge\Application\msedge.exe"),
        (Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe"),
        (Join-Path ${env:ProgramFiles(x86)} "Google\Chrome\Application\chrome.exe"),
        (Join-Path $env:LOCALAPPDATA "Google\Chrome\Application\chrome.exe")
    )
    foreach ($p in $candidates) {
        if ($p -and (Test-Path $p)) { return $p }
    }
    return ""
}

function Get-CurrentScreens {
    $all = [System.Windows.Forms.Screen]::AllScreens
    $list = @()
    for ($i = 0; $i -lt $all.Length; $i++) {
        $s = $all[$i]
        $list += [pscustomobject]@{
            Index      = $i
            DeviceName = $s.DeviceName
            Primary    = [bool]$s.Primary
            X          = [int]$s.Bounds.X
            Y          = [int]$s.Bounds.Y
            Width      = [int]$s.Bounds.Width
            Height     = [int]$s.Bounds.Height
        }
    }
    return $list
}

function Get-IsolatedProfilePids {
    $pids = New-Object System.Collections.Generic.List[uint32]
    try {
        if ($null -ne $script:BrowserProc -and -not $script:BrowserProc.HasExited) {
            $pids.Add([uint32]$script:BrowserProc.Id)
        }
    } catch {}
    try {
        $escaped = $script:ProfileDir.Replace("\", "\\")
        $procs = Get-CimInstance Win32_Process -Filter "Name = 'msedge.exe' OR Name = 'chrome.exe'" -ErrorAction SilentlyContinue
        foreach ($p in $procs) {
            if ($p.CommandLine -and ($p.CommandLine.IndexOf($script:ProfileDir, [System.StringComparison]::OrdinalIgnoreCase) -ge 0)) {
                $uid = [uint32]$p.ProcessId
                if (-not $pids.Contains($uid)) { $pids.Add($uid) }
            }
        }
    } catch {}
    return $pids.ToArray()
}

function Stop-IsolatedBrowser {
    $pids = Get-IsolatedProfilePids
    foreach ($pidVal in $pids) {
        try {
            $procObj = Get-Process -Id ([int]$pidVal) -ErrorAction SilentlyContinue
            if ($null -ne $procObj -and -not $procObj.HasExited) {
                $procObj.CloseMainWindow() | Out-Null
            }
        } catch {}
    }
    Start-Sleep -Milliseconds 350
    $remain = Get-IsolatedProfilePids
    foreach ($pidVal in $remain) {
        try {
            Stop-Process -Id ([int]$pidVal) -Force -ErrorAction SilentlyContinue
        } catch {}
    }
    $script:BrowserProc = $null
    $script:LastSnapKey = ""
}

function Update-KeepAwakeState {
    if ($script:Config.keepAwake -and $script:PlaybackDesired -and -not $script:IsClosing) {
        [TvPlayerWin32]::SetThreadExecutionState(
            [TvPlayerWin32]::ES_CONTINUOUS -bor [TvPlayerWin32]::ES_DISPLAY_REQUIRED -bor [TvPlayerWin32]::ES_SYSTEM_REQUIRED
        ) | Out-Null
    } else {
        [TvPlayerWin32]::SetThreadExecutionState([TvPlayerWin32]::ES_CONTINUOUS) | Out-Null
    }
}

function Start-IsolatedBrowserOnScreen {
    param($TargetScreen)
    $exe = Find-ChromiumExecutable
    if (-not $exe) {
        [System.Windows.MessageBox]::Show(
            "找不到 Microsoft Edge 或 Google Chrome，無法啟動活動看板。",
            "找不到瀏覽器",
            [System.Windows.MessageBoxButton]::OK,
            [System.Windows.MessageBoxImage]::Error
        ) | Out-Null
        return $false
    }

    Stop-IsolatedBrowser

    $url = Normalize-DashboardUrl -RawUrl $script:Config.boardUrl -DefaultUrl $script:DefaultBoardUrl
    $argArray = Build-BrowserKioskArgs `
        -Url $url `
        -ProfileDir $script:ProfileDir `
        -X $TargetScreen.X `
        -Y $TargetScreen.Y `
        -Width $TargetScreen.Width `
        -Height $TargetScreen.Height

    $quotedArgs = ($argArray | ForEach-Object {
        if ($_ -match '\s') { '"' + $_ + '"' } else { $_ }
    }) -join " "

    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $exe
    $psi.Arguments = $quotedArgs
    $psi.UseShellExecute = $false
    $script:BrowserProc = [System.Diagnostics.Process]::Start($psi)
    $script:LastSnapKey = ""

    # Wait briefly for window handle then snap cleanly onto Monitor 2 without stealing focus
    for ($attempt = 0; $attempt -lt 12; $attempt++) {
        Start-Sleep -Milliseconds 250
        $hwnd = [TvPlayerWin32]::FindMainWindowForPids((Get-IsolatedProfilePids))
        if ($hwnd -ne [IntPtr]::Zero) {
            [TvPlayerWin32]::SnapWindowToRect(
                $hwnd,
                $TargetScreen.X,
                $TargetScreen.Y,
                $TargetScreen.Width,
                $TargetScreen.Height,
                $true
            ) | Out-Null
            $script:LastSnapKey = "$($TargetScreen.X),$($TargetScreen.Y),$($TargetScreen.Width),$($TargetScreen.Height)"
            break
        }
    }
    return $true
}

function Ensure-BrowserPinnedToTarget {
    param($TargetScreen, [switch]$ForceSnap)
    $pids = Get-IsolatedProfilePids
    if ($pids.Length -eq 0) {
        return Start-IsolatedBrowserOnScreen -TargetScreen $TargetScreen
    }
    $hwnd = [TvPlayerWin32]::FindMainWindowForPids($pids)
    if ($hwnd -eq [IntPtr]::Zero) {
        return $false
    }
    $key = "$($TargetScreen.X),$($TargetScreen.Y),$($TargetScreen.Width),$($TargetScreen.Height)"
    if ($ForceSnap -or $script:LastSnapKey -ne $key) {
        [TvPlayerWin32]::SnapWindowToRect(
            $hwnd,
            $TargetScreen.X,
            $TargetScreen.Y,
            $TargetScreen.Width,
            $TargetScreen.Height,
            $true
        ) | Out-Null
        $script:LastSnapKey = $key
    } else {
        # Gently reinforce topmost without moving or activating
        [TvPlayerWin32]::SnapWindowToRect(
            $hwnd,
            $TargetScreen.X,
            $TargetScreen.Y,
            $TargetScreen.Width,
            $TargetScreen.Height,
            $true
        ) | Out-Null
    }
    return $true
}

function Capture-ScreenThumbnail {
    param($ScreenObj)
    if ($null -eq $ScreenObj -or $ScreenObj.Width -le 0 -or $ScreenObj.Height -le 0) { return $null }
    $fullBmp = $null
    $gfx = $null
    $thumbBmp = $null
    $thumbGfx = $null
    $ms = $null
    try {
        $fullBmp = New-Object System.Drawing.Bitmap($ScreenObj.Width, $ScreenObj.Height, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
        $gfx = [System.Drawing.Graphics]::FromImage($fullBmp)
        $gfx.CopyFromScreen($ScreenObj.X, $ScreenObj.Y, 0, 0, (New-Object System.Drawing.Size($ScreenObj.Width, $ScreenObj.Height)))

        $targetW = 304
        $targetH = [Math]::Max(90, [int][Math]::Round($targetW * ($ScreenObj.Height / [double]$ScreenObj.Width)))
        $thumbBmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
        $thumbGfx = [System.Drawing.Graphics]::FromImage($thumbBmp)
        $thumbGfx.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $thumbGfx.DrawImage($fullBmp, 0, 0, $targetW, $targetH)

        $ms = New-Object System.IO.MemoryStream
        $thumbBmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
        $ms.Position = 0

        $bi = New-Object System.Windows.Media.Imaging.BitmapImage
        $bi.BeginInit()
        $bi.CacheOption = [System.Windows.Media.Imaging.BitmapCacheOption]::OnLoad
        $bi.StreamSource = $ms
        $bi.EndInit()
        $bi.Freeze()
        return $bi
    } catch {
        return $null
    } finally {
        if ($null -ne $ms) { $ms.Dispose() }
        if ($null -ne $thumbGfx) { $thumbGfx.Dispose() }
        if ($null -ne $thumbBmp) { $thumbBmp.Dispose() }
        if ($null -ne $gfx) { $gfx.Dispose() }
        if ($null -ne $fullBmp) { $fullBmp.Dispose() }
    }
}

# Build WPF Control Window (stays compact on Monitor 1)
[xml]$xaml = @"
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="青發街電視看板控制台"
        Width="336"
        SizeToContent="Height"
        WindowStyle="None"
        AllowsTransparency="True"
        Background="Transparent"
        ResizeMode="NoResize"
        ShowInTaskbar="True"
        Topmost="True">
    <Border CornerRadius="14" Background="#F2111B29" BorderBrush="#4438BDF8" BorderThickness="1.2" Padding="12">
        <Border.Effect>
            <DropShadowEffect BlurRadius="16" ShadowDepth="4" Opacity="0.45" Color="#000000"/>
        </Border.Effect>
        <StackPanel>
            <!-- Drag Header -->
            <Grid x:Name="DragHeader" Cursor="SizeAll" Background="Transparent" Margin="0,0,0,8">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="Auto"/>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="Auto"/>
                </Grid.ColumnDefinitions>
                <Ellipse x:Name="StatusDot" Grid.Column="0" Width="11" Height="11" Fill="#22C55E" VerticalAlignment="Center" Margin="0,0,8,0"/>
                <StackPanel Grid.Column="1" VerticalAlignment="Center">
                    <TextBlock Text="📺 青發街電視看板播放器" Foreground="#F8FAFC" FontWeight="Bold" FontSize="13.5" FontFamily="Microsoft JhengHei"/>
                    <TextBlock x:Name="StatusSubText" Text="正在偵測第 2 個螢幕..." Foreground="#94A3B8" FontSize="11" FontFamily="Microsoft JhengHei" TextTrimming="CharacterEllipsis"/>
                </StackPanel>
                <StackPanel Grid.Column="2" Orientation="Horizontal">
                    <Button x:Name="BtnTogglePreview" Content="🔽" ToolTip="收起／展開即時監控縮圖" Width="26" Height="26" Margin="2,0"
                            Background="#1E293B" Foreground="#E2E8F0" BorderBrush="#334155" BorderThickness="1" Cursor="Hand"/>
                    <Button x:Name="BtnMinimize" Content="—" ToolTip="縮細至工作列（第 2 個 Mon 照常播）" Width="26" Height="26" Margin="2,0"
                            Background="#1E293B" Foreground="#E2E8F0" BorderBrush="#334155" BorderThickness="1" Cursor="Hand"/>
                </StackPanel>
            </Grid>

            <!-- Live Monitor 2 Preview -->
            <StackPanel x:Name="PreviewPanel">
                <Border CornerRadius="8" Background="#090E17" BorderBrush="#334155" BorderThickness="1" Height="172" ClipToBounds="True">
                    <Grid>
                        <Image x:Name="PreviewImage" Stretch="Uniform"/>
                        <TextBlock x:Name="PreviewPlaceholder"
                                   Text="等待第 2 個螢幕連線...&#x0a;（請確認按 Win+P 已選「延伸」）"
                                   Foreground="#94A3B8" FontSize="12" FontFamily="Microsoft JhengHei"
                                   TextAlignment="Center" HorizontalAlignment="Center" VerticalAlignment="Center"
                                   TextWrapping="Wrap" Margin="12"/>
                    </Grid>
                </Border>
                <Grid Margin="0,5,0,8">
                    <Grid.ColumnDefinitions>
                        <ColumnDefinition Width="*"/>
                        <ColumnDefinition Width="Auto"/>
                    </Grid.ColumnDefinitions>
                    <TextBlock x:Name="PreviewMetaText" Grid.Column="0" Text="即時監控：等待畫面..." Foreground="#94A3B8" FontSize="10.5" FontFamily="Microsoft JhengHei"/>
                    <TextBlock x:Name="ScreenInfoText" Grid.Column="1" Text="" Foreground="#38BDF8" FontSize="10.5" FontFamily="Microsoft JhengHei"/>
                </Grid>
            </StackPanel>

            <!-- Action Buttons Row 1 -->
            <UniformGrid Columns="2" Margin="0,0,0,6">
                <Button x:Name="BtnReload" Content="🔄 重新整理看板" Height="32" Margin="0,0,4,0"
                        Background="#0F766E" Foreground="#FFFFFF" FontWeight="Bold" FontSize="12" FontFamily="Microsoft JhengHei"
                        BorderThickness="0" Cursor="Hand"/>
                <Button x:Name="BtnSnapMon2" Content="📌 歸位第 2 Mon" Height="32" Margin="4,0,0,0"
                        Background="#1D4ED8" Foreground="#FFFFFF" FontWeight="Bold" FontSize="12" FontFamily="Microsoft JhengHei"
                        BorderThickness="0" Cursor="Hand"/>
            </UniformGrid>

            <!-- Action Buttons Row 2 -->
            <UniformGrid Columns="3" Margin="0,0,0,6">
                <Button x:Name="BtnPlayPause" Content="⏸ 暫停播放" Height="28" Margin="0,0,3,0"
                        Background="#1E293B" Foreground="#E2E8F0" FontSize="11.5" FontFamily="Microsoft JhengHei"
                        BorderBrush="#334155" BorderThickness="1" Cursor="Hand"/>
                <Button x:Name="BtnSettings" Content="⚙️ 改看板網址" Height="28" Margin="2,0,2,0"
                        Background="#1E293B" Foreground="#E2E8F0" FontSize="11.5" FontFamily="Microsoft JhengHei"
                        BorderBrush="#334155" BorderThickness="1" Cursor="Hand"/>
                <Button x:Name="BtnCloseAll" Content="❌ 結束看板" Height="28" Margin="3,0,0,0"
                        Background="#7F1D1D" Foreground="#FEE2E2" FontWeight="Bold" FontSize="11.5" FontFamily="Microsoft JhengHei"
                        BorderBrush="#991B1B" BorderThickness="1" Cursor="Hand"/>
            </UniformGrid>

            <!-- Inline Settings Panel (no popup modal, always visible & clickable!) -->
            <Border x:Name="SettingsPanel" Visibility="Collapsed" CornerRadius="10" Background="#162235" BorderBrush="#38BDF8" BorderThickness="1" Padding="10" Margin="0,2,0,8">
                <StackPanel>
                    <TextBlock Text="⚙️ 設定活動看板網址（或 Google Sheet CSV 連結）" Foreground="#F8FAFC" FontWeight="Bold" FontSize="12" FontFamily="Microsoft JhengHei" Margin="0,0,0,4"/>
                    <TextBlock Text="直接貼上「看板公開表 (output=csv)」連結或完整看板網址，程式會自動駁通！" Foreground="#94A3B8" FontSize="10.5" FontFamily="Microsoft JhengHei" TextWrapping="Wrap" Margin="0,0,0,6"/>
                    <TextBox x:Name="TxtBoardUrl" Height="54" TextWrapping="Wrap" AcceptsReturn="False" VerticalScrollBarVisibility="Auto"
                             Background="#0B1220" Foreground="#F8FAFC" CaretBrush="#38BDF8" BorderBrush="#475569" Padding="6" FontSize="11.5"/>
                    <TextBlock x:Name="TxtUrlErr" Text="" Foreground="#FCA5A5" FontSize="11" FontFamily="Microsoft JhengHei" TextWrapping="Wrap" Margin="0,4,0,0"/>
                    <UniformGrid Columns="2" Margin="0,8,0,4">
                        <Button x:Name="BtnPasteUrl" Content="📋 貼上剪貼簿" Height="28" Margin="0,0,3,0"
                                Background="#334155" Foreground="#F8FAFC" FontSize="11.5" FontFamily="Microsoft JhengHei" BorderThickness="0" Cursor="Hand"/>
                        <Button x:Name="BtnResetUrl" Content="↺ 預設示範網址" Height="28" Margin="3,0,0,0"
                                Background="#334155" Foreground="#E2E8F0" FontSize="11.5" FontFamily="Microsoft JhengHei" BorderThickness="0" Cursor="Hand"/>
                    </UniformGrid>
                    <UniformGrid Columns="2" Margin="0,2,0,0">
                        <Button x:Name="BtnCancelSettings" Content="取消" Height="30" Margin="0,0,3,0"
                                Background="#1E293B" Foreground="#CBD5E1" FontSize="11.5" FontFamily="Microsoft JhengHei" BorderBrush="#475569" BorderThickness="1" Cursor="Hand"/>
                        <Button x:Name="BtnSaveSettings" Content="💾 儲存並更新電視" Height="30" Margin="3,0,0,0"
                                Background="#0F766E" Foreground="#FFFFFF" FontWeight="Bold" FontSize="11.5" FontFamily="Microsoft JhengHei" BorderThickness="0" Cursor="Hand"/>
                    </UniformGrid>
                </StackPanel>
            </Border>

            <!-- Toggles -->
            <Grid Margin="0,2,0,0">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="Auto"/>
                </Grid.ColumnDefinitions>
                <CheckBox x:Name="ChkKeepAwake" Grid.Column="0" Content="防熄 Mon（長亮不休眠）" IsChecked="True"
                          Foreground="#CBD5E1" FontSize="11" FontFamily="Microsoft JhengHei" VerticalAlignment="Center"/>
                <CheckBox x:Name="ChkTopmost" Grid.Column="1" Content="控制台置頂" IsChecked="True"
                          Foreground="#CBD5E1" FontSize="11" FontFamily="Microsoft JhengHei" VerticalAlignment="Center"/>
            </Grid>
        </StackPanel>
    </Border>
</Window>
"@

$reader = New-Object System.Xml.XmlNodeReader $xaml
$window = [Windows.Markup.XamlReader]::Load($reader)

$dragHeader         = $window.FindName("DragHeader")
$statusDot          = $window.FindName("StatusDot")
$statusSubText      = $window.FindName("StatusSubText")
$btnTogglePreview   = $window.FindName("BtnTogglePreview")
$btnMinimize        = $window.FindName("BtnMinimize")
$previewPanel       = $window.FindName("PreviewPanel")
$previewImage       = $window.FindName("PreviewImage")
$previewPlaceholder = $window.FindName("PreviewPlaceholder")
$previewMetaText    = $window.FindName("PreviewMetaText")
$screenInfoText     = $window.FindName("ScreenInfoText")
$btnReload          = $window.FindName("BtnReload")
$btnSnapMon2        = $window.FindName("BtnSnapMon2")
$btnPlayPause       = $window.FindName("BtnPlayPause")
$btnSettings        = $window.FindName("BtnSettings")
$btnCloseAll        = $window.FindName("BtnCloseAll")
$settingsPanel      = $window.FindName("SettingsPanel")
$txtBoardUrl        = $window.FindName("TxtBoardUrl")
$txtUrlErr          = $window.FindName("TxtUrlErr")
$btnPasteUrl        = $window.FindName("BtnPasteUrl")
$btnResetUrl        = $window.FindName("BtnResetUrl")
$btnCancelSettings  = $window.FindName("BtnCancelSettings")
$btnSaveSettings    = $window.FindName("BtnSaveSettings")
$chkKeepAwake       = $window.FindName("ChkKeepAwake")
$chkTopmost         = $window.FindName("ChkTopmost")

$icoPath = Join-Path $PSScriptRoot "tv.ico"
if (Test-Path $icoPath) {
    try {
        $window.Icon = [System.Windows.Media.Imaging.BitmapFrame]::Create((New-Object System.Uri($icoPath)))
    } catch {}
}

# Position controller safely on Primary monitor using WPF DIP WorkArea (100% DPI-aware!)
function Get-PrimaryWpfWorkArea {
    $wa = [System.Windows.SystemParameters]::WorkArea
    return [pscustomobject]@{
        X      = [double]$wa.Left
        Y      = [double]$wa.Top
        Width  = [double]$wa.Width
        Height = [double]$wa.Height
    }
}

$wpfArea = Get-PrimaryWpfWorkArea
if ($script:Config.panelLeft -ge 0 -and $script:Config.panelTop -ge 0) {
    $pos = Clamp-WindowToBounds -Left $script:Config.panelLeft -Top $script:Config.panelTop -Width 336 -Height 380 `
        -WorkX $wpfArea.X -WorkY $wpfArea.Y -WorkWidth $wpfArea.Width -WorkHeight $wpfArea.Height
    $window.Left = $pos.Left
    $window.Top = $pos.Top
} else {
    $window.Left = [Math]::Max($wpfArea.X + 24, $wpfArea.X + $wpfArea.Width - 360)
    $window.Top = $wpfArea.Y + 36
}

$chkKeepAwake.IsChecked = [bool]$script:Config.keepAwake
$chkTopmost.IsChecked = [bool]$script:Config.panelTopmost
$window.Topmost = [bool]$script:Config.panelTopmost

function Apply-PreviewVisibility {
    if ($script:Config.previewExpanded) {
        $previewPanel.Visibility = [System.Windows.Visibility]::Visible
        $btnTogglePreview.Content = "🔽"
    } else {
        $previewPanel.Visibility = [System.Windows.Visibility]::Collapsed
        $btnTogglePreview.Content = "🔼"
    }
}
Apply-PreviewVisibility

function Toggle-InlineSettingsPanel {
    param([switch]$ForceClose)
    $isOpen = ($settingsPanel.Visibility -eq [System.Windows.Visibility]::Visible)
    if ($ForceClose -or $isOpen) {
        $settingsPanel.Visibility = [System.Windows.Visibility]::Collapsed
        $txtUrlErr.Text = ""
        return
    }
    $txtBoardUrl.Text = $script:Config.boardUrl
    $txtUrlErr.Text = ""
    $settingsPanel.Visibility = [System.Windows.Visibility]::Visible
    # Ensure window stays safely inside WPF DIP working area after expanding
    try {
        $window.UpdateLayout()
        $area = Get-PrimaryWpfWorkArea
        $h = if ($window.ActualHeight -gt 0) { $window.ActualHeight } else { 540 }
        $pos = Clamp-WindowToBounds -Left $window.Left -Top $window.Top -Width 336 -Height $h `
            -WorkX $area.X -WorkY $area.Y -WorkWidth $area.Width -WorkHeight $area.Height
        $window.Left = $pos.Left
        $window.Top = $pos.Top
        $window.Activate() | Out-Null
        $txtBoardUrl.Focus() | Out-Null
        $txtBoardUrl.SelectAll()
    } catch {}
}

function Run-WatchdogCycle {
    param([switch]$ForceSnap, [switch]$ForcePreview)
    if ($script:IsClosing) { return }

    Update-KeepAwakeState

    $screens = Get-CurrentScreens
    $prefIdx = if ($AllowSingleScreenTest) { 0 } else { $script:Config.preferredScreenIndex }
    $resolved = Resolve-TvTargetScreen -Screens $screens -PreferredIndex $prefIdx

    if ($resolved.Found) {
        $scr = $resolved.Screen
        $screenInfoText.Text = ("螢幕 {0} ({1}x{2})" -f ($scr.Index + 1), $scr.Width, $scr.Height)

        if ($script:PlaybackDesired) {
            Ensure-BrowserPinnedToTarget -TargetScreen $scr -ForceSnap:$ForceSnap | Out-Null
        }

        if ($script:Config.previewExpanded -or $ForcePreview) {
            $thumb = Capture-ScreenThumbnail -ScreenObj $scr
            if ($null -ne $thumb) {
                $previewImage.Source = $thumb
                $previewPlaceholder.Visibility = [System.Windows.Visibility]::Collapsed
                $previewMetaText.Text = ("即時監控更新：{0}" -f (Get-Date -Format "HH:mm:ss"))
            }
        }
    } else {
        $screenInfoText.Text = ("共偵測 {0} 個螢幕" -f $screens.Count)
        $previewImage.Source = $null
        $previewPlaceholder.Visibility = [System.Windows.Visibility]::Visible
        $previewMetaText.Text = "未偵測到第 2 個螢幕，插好無線 HDMI 即自動播放"
    }

    $running = ((Get-IsolatedProfilePids).Length -gt 0)
    $st = Format-TvStatusSummary `
        -ScreenFound $resolved.Found `
        -IsSecondary $resolved.IsSecondary `
        -BrowserRunning $running `
        -KeepAwakeActive ([bool]$script:Config.keepAwake -and $script:PlaybackDesired)

    $statusSubText.Text = $st.Text
    $dotColor = switch ($st.Tone) {
        "ok"      { "#22C55E" }
        "warn"    { "#F59E0B" }
        default   { "#EF4444" }
    }
    $statusDot.Fill = (New-Object System.Windows.Media.BrushConverter).ConvertFromString($dotColor)
    $btnPlayPause.Content = if ($script:PlaybackDesired) { "⏸ 暫停播放" } else { "▶ 啟動看板" }
}

# Event Bindings
$dragHeader.Add_MouseLeftButtonDown({
    try { $window.DragMove() } catch {}
    $script:Config.panelLeft = $window.Left
    $script:Config.panelTop = $window.Top
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
})

$btnTogglePreview.Add_Click({
    $script:Config.previewExpanded = -not [bool]$script:Config.previewExpanded
    Apply-PreviewVisibility
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
    if ($script:Config.previewExpanded) { Run-WatchdogCycle -ForcePreview }
})

$btnMinimize.Add_Click({
    $window.WindowState = [System.Windows.WindowState]::Minimized
})

$btnReload.Add_Click({
    $script:PlaybackDesired = $true
    $screens = Get-CurrentScreens
    $prefIdx = if ($AllowSingleScreenTest) { 0 } else { $script:Config.preferredScreenIndex }
    $resolved = Resolve-TvTargetScreen -Screens $screens -PreferredIndex $prefIdx
    if ($resolved.Found) {
        Start-IsolatedBrowserOnScreen -TargetScreen $resolved.Screen | Out-Null
    }
    Run-WatchdogCycle -ForcePreview
})

$btnSnapMon2.Add_Click({
    $script:PlaybackDesired = $true
    Run-WatchdogCycle -ForceSnap -ForcePreview
})

$btnPlayPause.Add_Click({
    if ($script:PlaybackDesired) {
        $script:PlaybackDesired = $false
        Stop-IsolatedBrowser
        Update-KeepAwakeState
    } else {
        $script:PlaybackDesired = $true
    }
    Run-WatchdogCycle -ForceSnap -ForcePreview
})

$btnSettings.Add_Click({
    Toggle-InlineSettingsPanel
})

$btnPasteUrl.Add_Click({
    try {
        $clip = [System.Windows.Clipboard]::GetText()
        if ($clip) {
            $txtBoardUrl.Text = $clip.Trim()
            $txtUrlErr.Text = ""
        } else {
            $txtUrlErr.Text = "剪貼簿目前沒有文字連結。"
        }
    } catch {
        $txtUrlErr.Text = "讀取剪貼簿失敗，請用 Ctrl+V 貼上。"
    }
})

$btnResetUrl.Add_Click({
    $txtBoardUrl.Text = $script:DefaultBoardUrl
    $txtUrlErr.Text = ""
})

$btnCancelSettings.Add_Click({
    Toggle-InlineSettingsPanel -ForceClose
})

$btnSaveSettings.Add_Click({
    $built = Build-BoardUrlFromInput -RawInput $txtBoardUrl.Text -BaseBoardUrl $script:DefaultBoardUrl
    if (-not $built) {
        $txtUrlErr.Text = "請輸入正確嘅 http:// 或 https:// 網址（不可含空格或引號）。"
        return
    }
    $script:Config.boardUrl = $built
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
    Toggle-InlineSettingsPanel -ForceClose
    if ($script:PlaybackDesired) {
        $screens = Get-CurrentScreens
        $prefIdx = if ($AllowSingleScreenTest) { 0 } else { $script:Config.preferredScreenIndex }
        $resolved = Resolve-TvTargetScreen -Screens $screens -PreferredIndex $prefIdx
        if ($resolved.Found) {
            Start-IsolatedBrowserOnScreen -TargetScreen $resolved.Screen | Out-Null
        }
    }
    Run-WatchdogCycle -ForcePreview
})

$chkKeepAwake.Add_Checked({
    $script:Config.keepAwake = $true
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
    Update-KeepAwakeState
    Run-WatchdogCycle
})
$chkKeepAwake.Add_Unchecked({
    $script:Config.keepAwake = $false
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
    Update-KeepAwakeState
    Run-WatchdogCycle
})

$chkTopmost.Add_Checked({
    $script:Config.panelTopmost = $true
    $window.Topmost = $true
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
})
$chkTopmost.Add_Unchecked({
    $script:Config.panelTopmost = $false
    $window.Topmost = $false
    Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
})

$btnCloseAll.Add_Click({
    $window.Close()
})

# Watchdog & Live Preview Timer (every 4 seconds)
$script:Timer = New-Object System.Windows.Threading.DispatcherTimer
$script:Timer.Interval = [TimeSpan]::FromSeconds(4)
$script:Timer.Add_Tick({
    Run-WatchdogCycle
})

$window.Add_Loaded({
    try {
        # Re-clamp on load to guarantee visibility on Monitor 1 regardless of DPI scaling
        $area = Get-PrimaryWpfWorkArea
        $pos = Clamp-WindowToBounds -Left $window.Left -Top $window.Top -Width 336 -Height 420 `
            -WorkX $area.X -WorkY $area.Y -WorkWidth $area.Width -WorkHeight $area.Height
        $window.Left = $pos.Left
        $window.Top = $pos.Top

        # Auto-expand Settings panel on first run (when still on default demo URL)
        if ($script:Config.boardUrl -eq $script:DefaultBoardUrl) {
            Toggle-InlineSettingsPanel
        }

        Run-WatchdogCycle -ForceSnap -ForcePreview
        $window.Activate() | Out-Null
        $script:Timer.Start()
    } catch {
        try {
            $errLog = Join-Path $script:AppDataDir "last_error.log"
            [System.IO.File]::WriteAllText($errLog, ($_ | Out-String), [System.Text.Encoding]::UTF8)
        } catch {}
    }
})

$window.Add_Closing({
    $script:IsClosing = $true
    try { $script:Timer.Stop() } catch {}
    Stop-IsolatedBrowser
    [TvPlayerWin32]::SetThreadExecutionState([TvPlayerWin32]::ES_CONTINUOUS) | Out-Null
    try {
        $script:Config.panelLeft = $window.Left
        $script:Config.panelTop = $window.Top
        Save-TvPlayerConfig -ConfigPath $script:ConfigPath -Config $script:Config
    } catch {}
    try {
        if ($null -ne $script:AppMutex) {
            $script:AppMutex.ReleaseMutex()
            $script:AppMutex.Dispose()
        }
    } catch {}
})

$window.ShowDialog() | Out-Null
