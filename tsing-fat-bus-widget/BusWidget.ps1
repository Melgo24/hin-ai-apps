# Hong Kong Bus Stop Real-Time Desktop Widget (Windows 10 / 11 Native WPF)
# Dynamically displays ALL KMB / LWB routes serving any chosen Hong Kong bus stop.
# Requires zero third-party dependencies. Launch silently via 啟動巴士小工具.vbs.

param(
    [switch]$CheckOnly
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName PresentationFramework
Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

# Native helper for freeing GDI HICON handles cleanly
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public static class NativeIconHelper {
    [DllImport("user32.dll", SetLastError = true)]
    public static extern bool DestroyIcon(IntPtr hIcon);
}
"@

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$logicPath = Join-Path $scriptDir "BusEtaLogic.ps1"
$settingsPath = Join-Path $scriptDir "settings.json"
$stopsCachePath = Join-Path $scriptDir "stops-cache.json"
$vbsLauncherPath = Join-Path $scriptDir "啟動巴士小工具.vbs"
$startupDir = [Environment]::GetFolderPath("Startup")
$startupShortcutPath = Join-Path $startupDir "香港巴士站實時時間.lnk"

if (-not (Test-Path -LiteralPath $logicPath)) {
    [System.Windows.Forms.MessageBox]::Show("找不到核心檔案 BusEtaLogic.ps1，請確認整個資料夾已完整複製。", "香港巴士站實時時間", [System.Windows.Forms.MessageBoxButtons]::OK, [System.Windows.Forms.MessageBoxIcon]::Error) | Out-Null
    exit 1
}

$logicSource = [System.IO.File]::ReadAllText($logicPath, [System.Text.Encoding]::UTF8)
. $logicPath

[xml]$xaml = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="香港巴士站實時時間"
        Width="390"
        SizeToContent="Height"
        WindowStyle="None"
        AllowsTransparency="True"
        Background="Transparent"
        ResizeMode="NoResize"
        ShowInTaskbar="False"
        Topmost="False"
        FontFamily="Microsoft JhengHei UI, Segoe UI, sans-serif">
    <Window.Resources>
        <Style x:Key="IconBtnStyle" TargetType="Button">
            <Setter Property="Width" Value="28"/>
            <Setter Property="Height" Value="28"/>
            <Setter Property="Margin" Value="2,0,0,0"/>
            <Setter Property="Background" Value="Transparent"/>
            <Setter Property="BorderThickness" Value="0"/>
            <Setter Property="Cursor" Value="Hand"/>
            <Setter Property="FontSize" Value="13"/>
            <Setter Property="VerticalContentAlignment" Value="Center"/>
            <Setter Property="HorizontalContentAlignment" Value="Center"/>
            <Setter Property="Template">
                <Setter.Value>
                    <ControlTemplate TargetType="Button">
                        <Border x:Name="Bd" Background="{TemplateBinding Background}" CornerRadius="7">
                            <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
                        </Border>
                        <ControlTemplate.Triggers>
                            <Trigger Property="IsMouseOver" Value="True">
                                <Setter TargetName="Bd" Property="Background" Value="#268899AA"/>
                            </Trigger>
                            <Trigger Property="IsPressed" Value="True">
                                <Setter TargetName="Bd" Property="Background" Value="#408899AA"/>
                            </Trigger>
                        </ControlTemplate.Triggers>
                    </ControlTemplate>
                </Setter.Value>
            </Setter>
        </Style>

        <Style x:Key="TabBtnStyle" TargetType="Button">
            <Setter Property="Height" Value="26"/>
            <Setter Property="Padding" Value="9,0"/>
            <Setter Property="Margin" Value="2"/>
            <Setter Property="BorderThickness" Value="0"/>
            <Setter Property="Cursor" Value="Hand"/>
            <Setter Property="FontSize" Value="11.5"/>
            <Setter Property="FontWeight" Value="SemiBold"/>
            <Setter Property="Template">
                <Setter.Value>
                    <ControlTemplate TargetType="Button">
                        <Border x:Name="TabBd" Background="{TemplateBinding Background}" CornerRadius="7" Padding="{TemplateBinding Padding}">
                            <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
                        </Border>
                    </ControlTemplate>
                </Setter.Value>
            </Setter>
        </Style>
    </Window.Resources>

    <Border x:Name="OuterCard" Margin="10" CornerRadius="14" BorderThickness="1">
        <Border.Effect>
            <DropShadowEffect BlurRadius="16" ShadowDepth="4" Direction="270" Opacity="0.35" Color="#000000"/>
        </Border.Effect>
        <Grid Margin="14,12,14,12">
            <Grid.RowDefinitions>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
                <RowDefinition Height="Auto"/>
            </Grid.RowDefinitions>

            <!-- Row 0: Header (draggable) -->
            <Grid x:Name="HeaderGrid" Grid.Row="0" Margin="0,0,0,8" Background="Transparent" Cursor="SizeAll">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="Auto"/>
                </Grid.ColumnDefinitions>
                <StackPanel Grid.Column="0" VerticalAlignment="Center" Margin="0,0,6,0">
                    <TextBlock x:Name="TitleText" Text="香港巴士站實時時間" FontSize="15" FontWeight="Bold" TextTrimming="CharacterEllipsis"/>
                    <TextBlock x:Name="StatusText" Text="載入實時班次中..." FontSize="11" Margin="0,2,0,0" TextTrimming="CharacterEllipsis"/>
                </StackPanel>
                <StackPanel Grid.Column="1" Orientation="Horizontal" VerticalAlignment="Top" Cursor="Arrow">
                    <Button x:Name="SearchBtn" Style="{StaticResource IconBtnStyle}" Content="🔍" ToolTip="搜尋及管理巴士站"/>
                    <Button x:Name="RefreshBtn" Style="{StaticResource IconBtnStyle}" Content="↻" ToolTip="立即更新班次"/>
                    <Button x:Name="ThemeBtn" Style="{StaticResource IconBtnStyle}" Content="☀" ToolTip="切換深色 / 淺色介面"/>
                    <Button x:Name="PinBtn" Style="{StaticResource IconBtnStyle}" Content="📌" ToolTip="置頂顯示開關"/>
                    <Button x:Name="HideBtn" Style="{StaticResource IconBtnStyle}" Content="—" ToolTip="隱藏至右下角系統列"/>
                    <Button x:Name="CloseBtn" Style="{StaticResource IconBtnStyle}" Content="✕" ToolTip="關閉小工具"/>
                </StackPanel>
            </Grid>

            <!-- Row 1: Saved Stops Tab Bar -->
            <Border x:Name="TabBarBg" Grid.Row="1" CornerRadius="9" Padding="3" Margin="0,0,0,8">
                <WrapPanel x:Name="TabPanel" Orientation="Horizontal"/>
            </Border>

            <!-- Row 2: Collapsible Stop Search & Filter Panel -->
            <Border x:Name="SearchPanel" Grid.Row="2" Visibility="Collapsed" CornerRadius="10" BorderThickness="1" Padding="10" Margin="0,0,0,8">
                <StackPanel>
                    <Grid Margin="0,0,0,6">
                        <Grid.ColumnDefinitions>
                            <ColumnDefinition Width="*"/>
                            <ColumnDefinition Width="Auto"/>
                        </Grid.ColumnDefinitions>
                        <TextBox x:Name="SearchInput" Grid.Column="0" Height="28" VerticalContentAlignment="Center" Padding="7,0" FontSize="12" BorderThickness="1"/>
                        <Button x:Name="DoSearchBtn" Grid.Column="1" Content="搜尋車站" Height="28" Padding="10,0" Margin="6,0,0,0" Cursor="Hand" FontSize="12" FontWeight="SemiBold" BorderThickness="0"/>
                    </Grid>
                    <Grid Margin="0,0,0,6">
                        <Grid.ColumnDefinitions>
                            <ColumnDefinition Width="*"/>
                            <ColumnDefinition Width="Auto"/>
                        </Grid.ColumnDefinitions>
                        <CheckBox x:Name="HideNoServiceChk" Grid.Column="0" Content="只顯示現有班次路線" FontSize="11.5" VerticalAlignment="Center" Cursor="Hand"/>
                        <TextBlock x:Name="SearchHintText" Grid.Column="1" Text="支援全港九巴／龍運站名" FontSize="10.5" VerticalAlignment="Center"/>
                    </Grid>
                    <ListBox x:Name="SearchResultList" MaxHeight="160" BorderThickness="1" FontSize="12" Visibility="Collapsed" ScrollViewer.HorizontalScrollBarVisibility="Disabled"/>
                    <StackPanel x:Name="ManageStopsBox" Margin="0,6,0,0">
                        <TextBlock x:Name="ManageStopsLabel" Text="已收藏車站（按 ✕ 移除）：" FontSize="10.5" Margin="0,0,0,4"/>
                        <WrapPanel x:Name="SavedStopsManagePanel" Orientation="Horizontal"/>
                    </StackPanel>
                </StackPanel>
            </Border>

            <!-- Row 3: Scrollable Bus Route Cards -->
            <ScrollViewer x:Name="BusScrollViewer" Grid.Row="3" MaxHeight="420" VerticalScrollBarVisibility="Auto" HorizontalScrollBarVisibility="Disabled">
                <StackPanel x:Name="BusListPanel"/>
            </ScrollViewer>

            <!-- Row 4: Subtle Footer -->
            <Grid Grid.Row="4" Margin="2,8,2,0">
                <Grid.ColumnDefinitions>
                    <ColumnDefinition Width="*"/>
                    <ColumnDefinition Width="Auto"/>
                </Grid.ColumnDefinitions>
                <TextBlock x:Name="FooterLeftText" Grid.Column="0" Text="每 30 秒自動更新 · 按 🔍 切換全港任何九巴站" FontSize="10.5"/>
                <TextBlock x:Name="ClockText" Grid.Column="1" Text="--:--" FontSize="11" FontWeight="SemiBold"/>
            </Grid>
        </Grid>
    </Border>
</Window>
'@

$reader = New-Object System.Xml.XmlNodeReader $xaml
$window = [Windows.Markup.XamlReader]::Load($reader)

if ($CheckOnly) {
    Write-Output "XAML_LOAD_OK"
    exit 0
}

# Single-instance guard
$mutexCreated = $false
$mutex = New-Object System.Threading.Mutex($true, "Local\HkBusStopWidget_v2", [ref]$mutexCreated)
$showEvent = New-Object System.Threading.EventWaitHandle($false, [System.Threading.EventResetMode]::AutoReset, "Local\HkBusStopWidget_ShowEvent_v2")

if (-not $mutexCreated) {
    try { [void]$showEvent.Set() } catch {}
    $showEvent.Dispose()
    $mutex.Dispose()
    exit 0
}

# Lookup named controls
$outerCard             = $window.FindName("OuterCard")
$headerGrid            = $window.FindName("HeaderGrid")
$titleText             = $window.FindName("TitleText")
$statusText            = $window.FindName("StatusText")
$searchBtn             = $window.FindName("SearchBtn")
$refreshBtn            = $window.FindName("RefreshBtn")
$themeBtn              = $window.FindName("ThemeBtn")
$pinBtn                = $window.FindName("PinBtn")
$hideBtn               = $window.FindName("HideBtn")
$closeBtn              = $window.FindName("CloseBtn")
$tabBarBg              = $window.FindName("TabBarBg")
$tabPanel              = $window.FindName("TabPanel")
$searchPanel           = $window.FindName("SearchPanel")
$searchInput           = $window.FindName("SearchInput")
$doSearchBtn           = $window.FindName("DoSearchBtn")
$hideNoServiceChk      = $window.FindName("HideNoServiceChk")
$searchHintText        = $window.FindName("SearchHintText")
$searchResultList      = $window.FindName("SearchResultList")
$manageStopsLabel      = $window.FindName("ManageStopsLabel")
$savedStopsManagePanel = $window.FindName("SavedStopsManagePanel")
$busListPanel          = $window.FindName("BusListPanel")
$footerLeftText        = $window.FindName("FooterLeftText")
$clockText             = $window.FindName("ClockText")

function New-SolidBrush {
    param([string]$Hex)
    return ([System.Windows.Media.BrushConverter]::new()).ConvertFromString($Hex)
}

function Get-ThemePalette {
    param([string]$ThemeName)
    if ($ThemeName -eq "Light") {
        return @{
            CardBg          = "#F7FAFCFF"
            CardBorder      = "#CBD5E1"
            TitleFg         = "#0F172A"
            SubFg           = "#475569"
            MutedFg         = "#64748B"
            IconFg          = "#334155"
            PinActiveBg     = "#DBEAFE"
            PinActiveFg     = "#1D4ED8"
            TabBarBg        = "#E2E8F0"
            TabActiveBg     = "#FFFFFF"
            TabActiveFg     = "#0F172A"
            TabInactiveBg   = "Transparent"
            TabInactiveFg   = "#475569"
            PanelBg         = "#F1F5F9"
            InputBg         = "#FFFFFF"
            InputBorder     = "#CBD5E1"
            AccentBg        = "#0F766E"
            AccentFg        = "#FFFFFF"
            RowBg           = "#FFFFFF"
            RowBorder       = "#E2E8F0"
            EtaNormalFg     = "#0F172A"
            EtaSoonFg       = "#047857"
            EtaUrgentFg     = "#C2410C"
            EtaEmptyFg      = "#94A3B8"
            ErrorFg         = "#B45309"
        }
    }
    return @{
        CardBg          = "#EE161C27"
        CardBorder      = "#334155"
        TitleFg         = "#F8FAFC"
        SubFg           = "#94A3B8"
        MutedFg         = "#64748B"
        IconFg          = "#CBD5E1"
        PinActiveBg     = "#2563EB"
        PinActiveFg     = "#FFFFFF"
        TabBarBg        = "#0F172A"
        TabActiveBg     = "#263348"
        TabActiveFg     = "#F8FAFC"
        TabInactiveBg   = "Transparent"
        TabInactiveFg   = "#94A3B8"
        PanelBg         = "#131B2A"
        InputBg         = "#1E293B"
        InputBorder     = "#334155"
        AccentBg        = "#0F766E"
        AccentFg        = "#FFFFFF"
        RowBg           = "#1E293B"
        RowBorder       = "#2D3B50"
        EtaNormalFg     = "#F8FAFC"
        EtaSoonFg       = "#34D399"
        EtaUrgentFg     = "#FBBF24"
        EtaEmptyFg      = "#64748B"
        ErrorFg         = "#FBBF24"
    }
}

# App state
$script:settings = Load-WidgetSettings -Path $settingsPath
$script:currentRows = @()
$script:lastHadError = $false
$script:activeJob = $null
$script:catalogJob = $null
$script:stopCatalog = @()
$script:catalogLoaded = $false
$script:lastSearchResults = @()
$script:isShuttingDown = $false
$script:trayIconHandle = [IntPtr]::Zero

$hideNoServiceChk.IsChecked = [bool]$script:settings.HideNoService

function Get-ActiveStopObject {
    foreach ($st in @($script:settings.SavedStops)) {
        if ($st.StopId -eq $script:settings.ActiveStopId) { return $st }
    }
    if (@($script:settings.SavedStops).Count -gt 0) {
        $script:settings.ActiveStopId = [string]$script:settings.SavedStops[0].StopId
        return $script:settings.SavedStops[0]
    }
    return @{ StopId = ""; Name = "請搜尋車站"; Label = "巴士站" }
}

function Save-CurrentSettings {
    if (-not [double]::IsNaN($window.Left) -and -not [double]::IsNaN($window.Top)) {
        $script:settings.Left = [Math]::Round($window.Left)
        $script:settings.Top = [Math]::Round($window.Top)
    }
    Save-WidgetSettings -Path $settingsPath -Settings $script:settings
}

function Invoke-ClampWindowToWorkArea {
    param([switch]$SaveAfter)
    if ($window.Visibility -ne [System.Windows.Visibility]::Visible) { return }
    if ([double]::IsNaN($window.Left) -or [double]::IsNaN($window.Top)) { return }
    $wa = [System.Windows.SystemParameters]::WorkArea
    $workAreaHash = @{
        Left   = $wa.Left
        Top    = $wa.Top
        Width  = $wa.Width
        Height = $wa.Height
    }
    $w = if ($window.ActualWidth -gt 0) { $window.ActualWidth } else { 390.0 }
    $h = if ($window.ActualHeight -gt 0) { $window.ActualHeight } else { 440.0 }
    $pos = Clamp-WindowPosition -Left $window.Left -Top $window.Top -Width $w -Height $h -WorkArea $workAreaHash
    if ([Math]::Abs($window.Left - $pos.Left) -gt 0.5) { $window.Left = $pos.Left }
    if ([Math]::Abs($window.Top - $pos.Top) -gt 0.5) { $window.Top = $pos.Top }
    if ($SaveAfter) { Save-CurrentSettings }
}

function Update-PinVisual {
    $pal = Get-ThemePalette -ThemeName $script:settings.Theme
    $window.Topmost = [bool]$script:settings.Topmost
    if ($script:settings.Topmost) {
        $pinBtn.Background = New-SolidBrush $pal.PinActiveBg
        $pinBtn.Foreground = New-SolidBrush $pal.PinActiveFg
        $pinBtn.ToolTip = "已置頂顯示（按一下取消置頂）"
    } else {
        $pinBtn.Background = [System.Windows.Media.Brushes]::Transparent
        $pinBtn.Foreground = New-SolidBrush $pal.IconFg
        $pinBtn.ToolTip = "置頂顯示開關"
    }
    if ($null -ne $script:menuTopmost) {
        $script:menuTopmost.Checked = [bool]$script:settings.Topmost
    }
}

function Render-StopTabs {
    $pal = Get-ThemePalette -ThemeName $script:settings.Theme
    $tabPanel.Children.Clear()
    $savedStopsManagePanel.Children.Clear()

    $stops = @($script:settings.SavedStops)
    $activeStop = Get-ActiveStopObject
    $titleText.Text = [string]$activeStop.Name
    if ($null -ne $notifyIcon) {
        $trayTitle = "巴士站：$($activeStop.Name)"
        $notifyIcon.Text = if ($trayTitle.Length -gt 60) { $trayTitle.Substring(0, 60) } else { $trayTitle }
    }

    foreach ($st in $stops) {
        $isActive = ($st.StopId -eq $script:settings.ActiveStopId)
        $btn = New-Object System.Windows.Controls.Button
        $btn.Style = $window.FindResource("TabBtnStyle")
        $btn.Content = [string]$st.Label
        $btn.ToolTip = [string]$st.Name
        $btn.Tag = [string]$st.StopId
        if ($isActive) {
            $btn.Background = New-SolidBrush $pal.TabActiveBg
            $btn.Foreground = New-SolidBrush $pal.TabActiveFg
        } else {
            $btn.Background = New-SolidBrush $pal.TabInactiveBg
            $btn.Foreground = New-SolidBrush $pal.TabInactiveFg
        }
        $btn.Add_Click({
            param($sender, $e)
            $clickedId = [string]$sender.Tag
            if ($clickedId -ne $script:settings.ActiveStopId) {
                $script:settings.ActiveStopId = $clickedId
                $script:currentRows = @()
                $script:lastHadError = $false
                Render-StopTabs
                Render-BusRows -Rows @()
                Save-CurrentSettings
                Start-BusRefresh
            }
        })
        [void]$tabPanel.Children.Add($btn)

        # Management chip in SearchPanel
        $chip = New-Object System.Windows.Controls.Border
        $chip.Background = New-SolidBrush $pal.RowBg
        $chip.BorderBrush = New-SolidBrush $pal.RowBorder
        $chip.BorderThickness = New-Object System.Windows.Thickness(1)
        $chip.CornerRadius = New-Object System.Windows.CornerRadius(6)
        $chip.Padding = New-Object System.Windows.Thickness(7, 2, 5, 2)
        $chip.Margin = New-Object System.Windows.Thickness(0, 0, 5, 4)

        $chipStack = New-Object System.Windows.Controls.StackPanel
        $chipStack.Orientation = "Horizontal"

        $chipTxt = New-Object System.Windows.Controls.TextBlock
        $chipTxt.Text = [string]$st.Label
        $chipTxt.Foreground = New-SolidBrush $pal.TitleFg
        $chipTxt.FontSize = 11
        $chipTxt.VerticalAlignment = "Center"
        [void]$chipStack.Children.Add($chipTxt)

        if ($stops.Count -gt 1) {
            $delBtn = New-Object System.Windows.Controls.Button
            $delBtn.Content = "✕"
            $delBtn.Tag = [string]$st.StopId
            $delBtn.Background = [System.Windows.Media.Brushes]::Transparent
            $delBtn.BorderThickness = New-Object System.Windows.Thickness(0)
            $delBtn.Foreground = New-SolidBrush $pal.SubFg
            $delBtn.FontSize = 10
            $delBtn.Margin = New-Object System.Windows.Thickness(4, 0, 0, 0)
            $delBtn.Cursor = "Hand"
            $delBtn.ToolTip = "移除此常用車站"
            $delBtn.Add_Click({
                param($sender, $e)
                $rmId = [string]$sender.Tag
                $remaining = @($script:settings.SavedStops | Where-Object { $_.StopId -ne $rmId })
                if ($remaining.Count -gt 0) {
                    $script:settings.SavedStops = $remaining
                    if ($script:settings.ActiveStopId -eq $rmId) {
                        $script:settings.ActiveStopId = [string]$remaining[0].StopId
                        $script:currentRows = @()
                        Render-BusRows -Rows @()
                        Start-BusRefresh
                    }
                    Render-StopTabs
                    Save-CurrentSettings
                }
            })
            [void]$chipStack.Children.Add($delBtn)
        }

        $chip.Child = $chipStack
        [void]$savedStopsManagePanel.Children.Add($chip)
    }
}

function Render-BusRows {
    param([object[]]$Rows, [string]$EmptyMessage = "正在讀取該站所有巴士班次...")

    $pal = Get-ThemePalette -ThemeName $script:settings.Theme
    $busListPanel.Children.Clear()

    if ($null -eq $Rows -or $Rows.Count -eq 0) {
        $emptyBox = New-Object System.Windows.Controls.Border
        $emptyBox.Background = New-SolidBrush $pal.RowBg
        $emptyBox.BorderBrush = New-SolidBrush $pal.RowBorder
        $emptyBox.BorderThickness = New-Object System.Windows.Thickness(1)
        $emptyBox.CornerRadius = New-Object System.Windows.CornerRadius(10)
        $emptyBox.Padding = New-Object System.Windows.Thickness(12, 16, 12, 16)

        $tb = New-Object System.Windows.Controls.TextBlock
        $tb.Text = $EmptyMessage
        $tb.Foreground = New-SolidBrush $pal.SubFg
        $tb.FontSize = 12.5
        $tb.HorizontalAlignment = "Center"
        $emptyBox.Child = $tb
        [void]$busListPanel.Children.Add($emptyBox)
        return
    }

    for ($idx = 0; $idx -lt $Rows.Count; $idx++) {
        $item = $Rows[$idx]

        $rowBorder = New-Object System.Windows.Controls.Border
        $rowBorder.Background = New-SolidBrush $pal.RowBg
        $rowBorder.BorderBrush = New-SolidBrush $pal.RowBorder
        $rowBorder.BorderThickness = New-Object System.Windows.Thickness(1)
        $rowBorder.CornerRadius = New-Object System.Windows.CornerRadius(10)
        $rowBorder.Padding = New-Object System.Windows.Thickness(10, 7, 10, 7)
        $rowBorder.Margin = New-Object System.Windows.Thickness(0, 0, 0, $(if ($idx -lt ($Rows.Count - 1)) { 6 } else { 0 }))

        $grid = New-Object System.Windows.Controls.Grid
        $col0 = New-Object System.Windows.Controls.ColumnDefinition
        $col0.Width = [System.Windows.GridLength]::Auto
        $col1 = New-Object System.Windows.Controls.ColumnDefinition
        $col1.Width = New-Object System.Windows.GridLength(1, [System.Windows.GridUnitType]::Star)
        $col2 = New-Object System.Windows.Controls.ColumnDefinition
        $col2.Width = [System.Windows.GridLength]::Auto
        [void]$grid.ColumnDefinitions.Add($col0)
        [void]$grid.ColumnDefinitions.Add($col1)
        [void]$grid.ColumnDefinitions.Add($col2)

        # Route badge
        $badge = New-Object System.Windows.Controls.Border
        $badge.CornerRadius = New-Object System.Windows.CornerRadius(7)
        $badge.MinWidth = 52
        $badge.Padding = New-Object System.Windows.Thickness(6, 4, 6, 4)
        $badge.VerticalAlignment = "Center"
        $badge.Background = if ($item.HasEta) { New-SolidBrush "#D32F2F" } else { New-SolidBrush "#64748B" }

        $badgeTxt = New-Object System.Windows.Controls.TextBlock
        $badgeTxt.Text = [string]$item.Route
        $badgeTxt.Foreground = [System.Windows.Media.Brushes]::White
        $badgeTxt.FontWeight = "Bold"
        $badgeTxt.FontSize = 13.5
        $badgeTxt.HorizontalAlignment = "Center"
        $badge.Child = $badgeTxt
        [System.Windows.Controls.Grid]::SetColumn($badge, 0)
        [void]$grid.Children.Add($badge)

        # Destination & subsequent departures
        $destStack = New-Object System.Windows.Controls.StackPanel
        $destStack.Margin = New-Object System.Windows.Thickness(10, 0, 8, 0)
        $destStack.VerticalAlignment = "Center"

        $destTxt = New-Object System.Windows.Controls.TextBlock
        $destTxt.Text = [string]$item.Dest
        $destTxt.Foreground = New-SolidBrush $pal.TitleFg
        $destTxt.FontSize = 13
        $destTxt.FontWeight = "SemiBold"
        $destTxt.TextTrimming = "CharacterEllipsis"
        $itemRemark = if ($null -ne $item.PSObject.Properties["Remark"]) { [string]$item.Remark } else { "" }
        $destTxt.ToolTip = if (-not [string]::IsNullOrWhiteSpace($itemRemark)) { "$($item.Dest)`r`n備註：$itemRemark" } else { [string]$item.Dest }
        [void]$destStack.Children.Add($destTxt)

        if (-not [string]::IsNullOrWhiteSpace([string]$item.SecondaryText)) {
            $secTxt = New-Object System.Windows.Controls.TextBlock
            $secTxt.Text = [string]$item.SecondaryText
            $secTxt.Foreground = New-SolidBrush $pal.SubFg
            $secTxt.FontSize = 11
            $secTxt.Margin = New-Object System.Windows.Thickness(0, 2, 0, 0)
            $secTxt.TextTrimming = "CharacterEllipsis"
            [void]$destStack.Children.Add($secTxt)
        } elseif (-not [string]::IsNullOrWhiteSpace($itemRemark) -and $item.HasEta) {
            $rmkTxt = New-Object System.Windows.Controls.TextBlock
            $rmkTxt.Text = $itemRemark
            $rmkTxt.Foreground = New-SolidBrush $pal.ErrorFg
            $rmkTxt.FontSize = 10.5
            $rmkTxt.Margin = New-Object System.Windows.Thickness(0, 2, 0, 0)
            $rmkTxt.TextTrimming = "CharacterEllipsis"
            $rmkTxt.ToolTip = $itemRemark
            [void]$destStack.Children.Add($rmkTxt)
        }
        [System.Windows.Controls.Grid]::SetColumn($destStack, 1)
        [void]$grid.Children.Add($destStack)

        # Primary departure time
        $etaTxt = New-Object System.Windows.Controls.TextBlock
        $etaTxt.Text = [string]$item.PrimaryText
        $etaTxt.VerticalAlignment = "Center"
        $etaTxt.HorizontalAlignment = "Right"

        if ($item.HasEta) {
            $etaTxt.FontSize = 14
            $etaTxt.FontWeight = "Bold"
            $firstMins = $null
            if ($null -ne $item.Etas -and $item.Etas.Count -gt 0) {
                $firstMins = $item.Etas[0].Mins
            }
            if ($null -ne $firstMins -and $firstMins -le 2) {
                $etaTxt.Foreground = New-SolidBrush $pal.EtaUrgentFg
            } elseif ($null -ne $firstMins -and $firstMins -le 6) {
                $etaTxt.Foreground = New-SolidBrush $pal.EtaSoonFg
            } else {
                $etaTxt.Foreground = New-SolidBrush $pal.EtaNormalFg
            }
        } else {
            $etaTxt.FontSize = 11.5
            $etaTxt.Foreground = New-SolidBrush $pal.EtaEmptyFg
        }

        [System.Windows.Controls.Grid]::SetColumn($etaTxt, 2)
        [void]$grid.Children.Add($etaTxt)

        $rowBorder.Child = $grid
        [void]$busListPanel.Children.Add($rowBorder)
    }

    $window.Dispatcher.BeginInvoke(
        [System.Windows.Threading.DispatcherPriority]::Loaded,
        [Action]{ Invoke-ClampWindowToWorkArea }
    ) | Out-Null
}

function Apply-WidgetTheme {
    $pal = Get-ThemePalette -ThemeName $script:settings.Theme
    $outerCard.Background = New-SolidBrush $pal.CardBg
    $outerCard.BorderBrush = New-SolidBrush $pal.CardBorder
    $titleText.Foreground = New-SolidBrush $pal.TitleFg
    $statusText.Foreground = if ($script:lastHadError) { New-SolidBrush $pal.ErrorFg } else { New-SolidBrush $pal.SubFg }
    $footerLeftText.Foreground = New-SolidBrush $pal.MutedFg
    $clockText.Foreground = New-SolidBrush $pal.SubFg
    $tabBarBg.Background = New-SolidBrush $pal.TabBarBg

    $searchPanel.Background = New-SolidBrush $pal.PanelBg
    $searchPanel.BorderBrush = New-SolidBrush $pal.RowBorder
    $searchInput.Background = New-SolidBrush $pal.InputBg
    $searchInput.Foreground = New-SolidBrush $pal.TitleFg
    $searchInput.BorderBrush = New-SolidBrush $pal.InputBorder
    $searchInput.CaretBrush = New-SolidBrush $pal.TitleFg
    $doSearchBtn.Background = New-SolidBrush $pal.AccentBg
    $doSearchBtn.Foreground = New-SolidBrush $pal.AccentFg
    $hideNoServiceChk.Foreground = New-SolidBrush $pal.TitleFg
    $searchHintText.Foreground = New-SolidBrush $pal.SubFg
    $manageStopsLabel.Foreground = New-SolidBrush $pal.SubFg
    $searchResultList.Background = New-SolidBrush $pal.InputBg
    $searchResultList.Foreground = New-SolidBrush $pal.TitleFg
    $searchResultList.BorderBrush = New-SolidBrush $pal.InputBorder

    foreach ($btn in @($searchBtn, $refreshBtn, $themeBtn, $hideBtn, $closeBtn)) {
        $btn.Foreground = New-SolidBrush $pal.IconFg
    }
    $themeBtn.Content = if ($script:settings.Theme -eq "Light") { "☾" } else { "☀" }

    Update-PinVisual
    Render-StopTabs
    Render-BusRows -Rows $script:currentRows
}

# Build clean in-memory Bus Icon for System Tray
function New-BusTrayIcon {
    $bmp = New-Object System.Drawing.Bitmap(32, 32)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
        $g.Clear([System.Drawing.Color]::Transparent)

        $bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 211, 47, 47))
        $g.FillEllipse($bgBrush, 1, 1, 30, 30)
        $bgBrush.Dispose()

        $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
        $g.FillRectangle($whiteBrush, 8, 8, 16, 13)
        $winBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 22, 28, 39))
        $g.FillRectangle($winBrush, 10, 10, 12, 6)
        $winBrush.Dispose()
        $g.FillEllipse($whiteBrush, 9, 21, 4, 4)
        $g.FillEllipse($whiteBrush, 19, 21, 4, 4)
        $whiteBrush.Dispose()

        $hIcon = $bmp.GetHicon()
        $script:trayIconHandle = $hIcon
        return [System.Drawing.Icon]::FromHandle($hIcon)
    } finally {
        $g.Dispose()
        $bmp.Dispose()
    }
}

# Auto-start shortcut helpers
function Test-AutoStartEnabled {
    return (Test-Path -LiteralPath $startupShortcutPath)
}

function Set-AutoStartEnabled {
    param([bool]$Enable)
    if ($Enable) {
        $wsh = New-Object -ComObject WScript.Shell
        $sc = $wsh.CreateShortcut($startupShortcutPath)
        $sc.TargetPath = "$env:WINDIR\System32\wscript.exe"
        $sc.Arguments = "`"$vbsLauncherPath`""
        $sc.WorkingDirectory = $scriptDir
        $sc.Description = "香港巴士站實時到站時間小工具"
        $icoPath = Join-Path $scriptDir "bus.ico"
        if (Test-Path -LiteralPath $icoPath) {
            $sc.IconLocation = "$icoPath,0"
        }
        $sc.Save()
    } else {
        if (Test-Path -LiteralPath $startupShortcutPath) {
            Remove-Item -LiteralPath $startupShortcutPath -Force -ErrorAction SilentlyContinue
        }
    }
}

# Background catalog loader for searching any KMB/LWB stop
function Start-CatalogLoad {
    if ($script:catalogLoaded -or $null -ne $script:catalogJob) { return }
    $searchHintText.Text = "載入全港九巴車站清單中..."
    $ps = [PowerShell]::Create()
    [void]$ps.AddScript($logicSource)
    [void]$ps.AddScript({
        param($cachePath)
        Get-KmbStopCatalog -CachePath $cachePath
    })
    [void]$ps.AddArgument($stopsCachePath)
    $handle = $ps.BeginInvoke()
    $script:catalogJob = [pscustomobject]@{
        Ps     = $ps
        Handle = $handle
    }
}

function Invoke-RunStopSearch {
    $q = $searchInput.Text.Trim()
    if ([string]::IsNullOrEmpty($q)) {
        $searchResultList.Visibility = "Collapsed"
        $searchResultList.Items.Clear()
        $script:lastSearchResults = @()
        return
    }
    if (-not $script:catalogLoaded) {
        $searchHintText.Text = "正在下載車站清單，請稍候再按搜尋..."
        Start-CatalogLoad
        return
    }
    $hits = @(Search-KmbStops -Stops $script:stopCatalog -Query $q -Limit 40)
    $script:lastSearchResults = $hits
    $searchResultList.Items.Clear()
    if ($hits.Count -eq 0) {
        $searchHintText.Text = "找不到符合「$q」嘅九巴車站"
        $searchResultList.Visibility = "Collapsed"
        return
    }
    $searchHintText.Text = "找到 $($hits.Count) 個車站（點選即切換並收藏）"
    foreach ($h in $hits) {
        [void]$searchResultList.Items.Add($h.DisplayName)
    }
    $searchResultList.Visibility = "Visible"
}

function Complete-CatalogLoadIfReady {
    if ($null -eq $script:catalogJob) { return }
    if (-not $script:catalogJob.Handle.IsCompleted) { return }

    $job = $script:catalogJob
    $script:catalogJob = $null
    try {
        $out = $job.Ps.EndInvoke($job.Handle)
        if ($out -and $out.Count -gt 0) {
            $script:stopCatalog = @($out)
            $script:catalogLoaded = $true
            $searchHintText.Text = "已載入 $($script:stopCatalog.Count) 個全港九巴站"
            if (-not [string]::IsNullOrWhiteSpace($searchInput.Text)) {
                Invoke-RunStopSearch
            }
        } else {
            $searchHintText.Text = "車站清單載入失敗，請稍後重試"
        }
    } catch {
        $searchHintText.Text = "車站清單載入失敗，請稍後重試"
    } finally {
        $job.Ps.Dispose()
    }
}

# Non-blocking async ETA refresh via background PowerShell runspace
function Start-BusRefresh {
    param([bool]$ForceClear = $false)

    if ($script:isShuttingDown) { return }
    if ($null -ne $script:activeJob) {
        if (-not $script:activeJob.Handle.IsCompleted) { return }
    }

    if ($ForceClear) {
        $script:currentRows = @()
        Render-BusRows -Rows @()
    }

    $stopIdToFetch = [string]$script:settings.ActiveStopId
    if ([string]::IsNullOrWhiteSpace($stopIdToFetch)) { return }
    $hideNoSvc = [bool]$script:settings.HideNoService

    $statusText.Text = "更新班次中..."

    $ps = [PowerShell]::Create()
    [void]$ps.AddScript($logicSource)
    [void]$ps.AddScript({
        param($sid, $hideNo)
        Invoke-FetchStopBusData -StopId $sid -Now ([DateTimeOffset]::Now) -HideNoService $hideNo
    })
    [void]$ps.AddArgument($stopIdToFetch)
    [void]$ps.AddArgument($hideNoSvc)

    $handle = $ps.BeginInvoke()
    $script:activeJob = [pscustomobject]@{
        Ps     = $ps
        Handle = $handle
        StopId = $stopIdToFetch
    }
}

function Complete-BusRefreshIfReady {
    if ($null -eq $script:activeJob) { return }
    if (-not $script:activeJob.Handle.IsCompleted) { return }

    $job = $script:activeJob
    $script:activeJob = $null

    $result = $null
    $failed = $false
    try {
        $output = $job.Ps.EndInvoke($job.Handle)
        if ($output -and $output.Count -gt 0) {
            $result = $output[$output.Count - 1]
        } else {
            $failed = $true
        }
    } catch {
        $failed = $true
    } finally {
        $job.Ps.Dispose()
    }

    # Discard stale result if user switched stops mid-flight
    if ($job.StopId -ne $script:settings.ActiveStopId) {
        Start-BusRefresh
        return
    }

    $pal = Get-ThemePalette -ThemeName $script:settings.Theme
    if ($failed -or $null -eq $result -or $result.HadError) {
        $resolved = Resolve-RefreshState -PreviousRows $script:currentRows -NewRows @() -HadError $true
        $script:currentRows = $resolved.Rows
        $script:lastHadError = $true
        $statusText.Foreground = New-SolidBrush $pal.ErrorFg
        $statusText.Text = if ($resolved.KeptStale) { "連線暫時異常（保留上次班次）" } else { "無法連線至巴士伺服器，稍後重試" }
        Render-BusRows -Rows $script:currentRows -EmptyMessage "無法連線至巴士伺服器，稍後重試"
        return
    }

    $script:currentRows = @($result.Rows)
    $script:lastHadError = $false
    $tsFull = $result.UpdatedAt.ToLocalTime().ToString("HH:mm:ss")
    $statusText.Foreground = New-SolidBrush $pal.SubFg
    $statusText.Text = "$tsFull 已更新 · 共 $($result.TotalRoutes) 條線（$($result.ActiveRoutes) 條有車）"

    $emptyMsg = if ($result.TotalRoutes -eq 0) { "此站目前沒有九巴／龍運班次資料" } else { "現時暫無即將到達班次（可取消「只顯示現有班次路線」）" }
    Render-BusRows -Rows $script:currentRows -EmptyMessage $emptyMsg
}

# System Tray setup
$notifyIcon = New-Object System.Windows.Forms.NotifyIcon
$notifyIcon.Icon = New-BusTrayIcon
$notifyIcon.Text = "香港巴士站實時時間"
$notifyIcon.Visible = $true

$trayMenu = New-Object System.Windows.Forms.ContextMenuStrip

$menuToggleShow = New-Object System.Windows.Forms.ToolStripMenuItem("顯示 / 隱藏小工具")
$menuToggleShow.Add_Click({
    if ($window.Visibility -eq [System.Windows.Visibility]::Visible) {
        $window.Hide()
    } else {
        $window.Show()
        [void]$window.Activate()
    }
})

$script:menuTopmost = New-Object System.Windows.Forms.ToolStripMenuItem("置頂顯示")
$script:menuTopmost.Checked = [bool]$script:settings.Topmost
$script:menuTopmost.Add_Click({
    $script:settings.Topmost = -not [bool]$script:settings.Topmost
    Update-PinVisual
    Save-CurrentSettings
})

$menuRefresh = New-Object System.Windows.Forms.ToolStripMenuItem("立即更新班次")
$menuRefresh.Add_Click({ Start-BusRefresh })

$menuTheme = New-Object System.Windows.Forms.ToolStripMenuItem("切換深色 / 淺色介面")
$menuTheme.Add_Click({
    $script:settings.Theme = if ($script:settings.Theme -eq "Dark") { "Light" } else { "Dark" }
    Apply-WidgetTheme
    Save-CurrentSettings
})

$menuAutoStart = New-Object System.Windows.Forms.ToolStripMenuItem("開機自動啟動")
$menuAutoStart.Checked = Test-AutoStartEnabled
$menuAutoStart.Add_Click({
    $nextState = -not (Test-AutoStartEnabled)
    Set-AutoStartEnabled -Enable $nextState
    $menuAutoStart.Checked = Test-AutoStartEnabled
})

$menuExit = New-Object System.Windows.Forms.ToolStripMenuItem("結束小工具")
$menuExit.Add_Click({
    $script:isShuttingDown = $true
    $window.Close()
})

[void]$trayMenu.Items.Add($menuToggleShow)
[void]$trayMenu.Items.Add($script:menuTopmost)
[void]$trayMenu.Items.Add($menuRefresh)
[void]$trayMenu.Items.Add($menuTheme)
[void]$trayMenu.Items.Add((New-Object System.Windows.Forms.ToolStripSeparator))
[void]$trayMenu.Items.Add($menuAutoStart)
[void]$trayMenu.Items.Add((New-Object System.Windows.Forms.ToolStripSeparator))
[void]$trayMenu.Items.Add($menuExit)
$notifyIcon.ContextMenuStrip = $trayMenu

$notifyIcon.Add_MouseClick({
    param($sender, $e)
    if ($e.Button -eq [System.Windows.Forms.MouseButtons]::Left) {
        if ($window.Visibility -eq [System.Windows.Visibility]::Visible) {
            [void]$window.Activate()
        } else {
            $window.Show()
            [void]$window.Activate()
        }
    }
})

# Window drag (header only so search inputs & scrollbar work smoothly)
$headerGrid.Add_MouseLeftButtonDown({
    param($sender, $e)
    if ($e.ButtonState -eq [System.Windows.Input.MouseButtonState]::Pressed) {
        try {
            $window.DragMove()
            Invoke-ClampWindowToWorkArea -SaveAfter
        } catch {}
    }
})

$searchBtn.Add_Click({
    if ($searchPanel.Visibility -eq [System.Windows.Visibility]::Visible) {
        $searchPanel.Visibility = "Collapsed"
    } else {
        $searchPanel.Visibility = "Visible"
        Start-CatalogLoad
        [void]$searchInput.Focus()
    }
    $window.Dispatcher.BeginInvoke([System.Windows.Threading.DispatcherPriority]::Loaded, [Action]{ Invoke-ClampWindowToWorkArea }) | Out-Null
})

$doSearchBtn.Add_Click({ Invoke-RunStopSearch })

$searchInput.Add_KeyDown({
    param($sender, $e)
    if ($e.Key -eq [System.Windows.Input.Key]::Enter) {
        Invoke-RunStopSearch
        $e.Handled = $true
    }
})

$searchResultList.Add_SelectionChanged({
    $idx = $searchResultList.SelectedIndex
    if ($idx -lt 0 -or $idx -ge $script:lastSearchResults.Count) { return }
    $picked = $script:lastSearchResults[$idx]

    $exists = @($script:settings.SavedStops | Where-Object { $_.StopId -eq $picked.StopId }).Count -gt 0
    if (-not $exists) {
        $newStop = @{
            StopId = [string]$picked.StopId
            Name   = [string]$picked.Name
            Label  = (Format-StopTabLabel -Name $picked.Name)
        }
        $script:settings.SavedStops = @($script:settings.SavedStops) + @($newStop)
    }

    $script:settings.ActiveStopId = [string]$picked.StopId
    $script:currentRows = @()
    $script:lastHadError = $false
    $searchResultList.SelectedIndex = -1
    $searchPanel.Visibility = "Collapsed"

    Render-StopTabs
    Render-BusRows -Rows @()
    Save-CurrentSettings
    Start-BusRefresh
})

$hideNoServiceChk.Add_Click({
    $script:settings.HideNoService = [bool]$hideNoServiceChk.IsChecked
    Save-CurrentSettings
    Start-BusRefresh
})

$refreshBtn.Add_Click({ Start-BusRefresh })

$themeBtn.Add_Click({
    $script:settings.Theme = if ($script:settings.Theme -eq "Dark") { "Light" } else { "Dark" }
    Apply-WidgetTheme
    Save-CurrentSettings
})

$pinBtn.Add_Click({
    $script:settings.Topmost = -not [bool]$script:settings.Topmost
    Update-PinVisual
    Save-CurrentSettings
})

$hideBtn.Add_Click({ $window.Hide() })

$closeBtn.Add_Click({
    $script:isShuttingDown = $true
    $window.Close()
})

# Timers: 30s auto-refresh, 250ms async-job & show-event poll + live clock
$refreshTimer = New-Object System.Windows.Threading.DispatcherTimer
$refreshTimer.Interval = [TimeSpan]::FromSeconds(30)
$refreshTimer.Add_Tick({ Start-BusRefresh })

$pollTimer = New-Object System.Windows.Threading.DispatcherTimer
$pollTimer.Interval = [TimeSpan]::FromMilliseconds(250)
$pollTimer.Add_Tick({
    Complete-BusRefreshIfReady
    Complete-CatalogLoadIfReady
    $clockText.Text = [DateTime]::Now.ToString("HH:mm:ss")
    if ($showEvent.WaitOne(0)) {
        $window.Show()
        [void]$window.Activate()
    }
})

# Initial window positioning (clamped to current monitor DPI WorkArea)
$window.Add_Loaded({
    $wa = [System.Windows.SystemParameters]::WorkArea
    $workAreaHash = @{
        Left   = $wa.Left
        Top    = $wa.Top
        Width  = $wa.Width
        Height = $wa.Height
    }

    $w = if ($window.ActualWidth -gt 0) { $window.ActualWidth } else { 390.0 }
    $h = if ($window.ActualHeight -gt 0) { $window.ActualHeight } else { 440.0 }

    if ($null -ne $script:settings.Left -and $null -ne $script:settings.Top) {
        $pos = Clamp-WindowPosition -Left ([double]$script:settings.Left) -Top ([double]$script:settings.Top) -Width $w -Height $h -WorkArea $workAreaHash
        $window.Left = $pos.Left
        $window.Top = $pos.Top
    } else {
        $defaultLeft = $wa.Left + $wa.Width - $w - 18
        $defaultTop = $wa.Top + 18
        $pos = Clamp-WindowPosition -Left $defaultLeft -Top $defaultTop -Width $w -Height $h -WorkArea $workAreaHash
        $window.Left = $pos.Left
        $window.Top = $pos.Top
    }

    $clockText.Text = [DateTime]::Now.ToString("HH:mm:ss")
    Start-BusRefresh
    $pollTimer.Start()
    $refreshTimer.Start()
})

$window.Add_Closed({
    $script:isShuttingDown = $true
    try { $refreshTimer.Stop() } catch {}
    try { $pollTimer.Stop() } catch {}
    try { Save-CurrentSettings } catch {}
    try {
        $notifyIcon.Visible = $false
        $notifyIcon.Dispose()
    } catch {}
    if ($script:trayIconHandle -ne [IntPtr]::Zero) {
        try { [void][NativeIconHelper]::DestroyIcon($script:trayIconHandle) } catch {}
        $script:trayIconHandle = [IntPtr]::Zero
    }
    try { $showEvent.Dispose() } catch {}
    try { $mutex.ReleaseMutex() } catch {}
    try { $mutex.Dispose() } catch {}
    if ($null -ne $script:activeJob) {
        try { [void]$script:activeJob.Ps.BeginStop($null, $null) } catch {}
        $script:activeJob = $null
    }
    if ($null -ne $script:catalogJob) {
        try { [void]$script:catalogJob.Ps.BeginStop($null, $null) } catch {}
        $script:catalogJob = $null
    }
})

Apply-WidgetTheme
[void]$window.ShowDialog()
