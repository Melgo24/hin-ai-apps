# Pure logic helpers for Tsing Fat TV Dashboard Player (Windows PowerShell 5.1)
# Kept UI-free so it can be unit-tested cleanly.

function Normalize-DashboardUrl {
    param(
        [string]$RawUrl,
        [string]$DefaultUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/"
    )
    $s = if ($null -eq $RawUrl) { "" } else { $RawUrl.Trim() }
    if (-not $s) { return $DefaultUrl }
    if ($s -match '[\r\n"''<>]') { return "" }
    if ($s -notmatch '^https?://[^\s]+$') { return "" }
    return $s
}

function Build-BoardUrlFromInput {
    param(
        [string]$RawInput,
        [string]$BaseBoardUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/"
    )
    $clean = Normalize-DashboardUrl -RawUrl $RawInput -DefaultUrl $BaseBoardUrl
    if (-not $clean) { return "" }

    $baseClean = $BaseBoardUrl.Trim()

    # If user directly pasted a Google Apps Script Web App (/exec) URL, wrap it into ?api=...
    if ($clean -match '^https?://script\.google\.com/macros/s/[a-zA-Z0-9_-]+/exec(\?.*)?$') {
        if ($baseClean -match '\?') {
            return ($baseClean + "&api=" + [System.Uri]::EscapeDataString($clean))
        }
        return ($baseClean + "?api=" + [System.Uri]::EscapeDataString($clean))
    }

    # If user directly pasted a Google Sheets published CSV / sheet link, wrap it into ?sheet=...
    if ($clean -match '^https?://docs\.google\.com/spreadsheets/') {
        if ($baseClean -match '\?') {
            return ($baseClean + "&sheet=" + [System.Uri]::EscapeDataString($clean))
        }
        return ($baseClean + "?sheet=" + [System.Uri]::EscapeDataString($clean))
    }
    return $clean
}

function Resolve-TvTargetScreen {
    param(
        [Parameter(Mandatory = $false)]
        [object[]]$Screens = @(),
        [int]$PreferredIndex = -1
    )
    $list = @($Screens | Where-Object { $null -ne $_ })
    if ($list.Count -eq 0) {
        return [pscustomobject]@{
            Found       = $false
            IsSecondary = $false
            Screen      = $null
            Reason      = "NO_SCREENS"
        }
    }

    if ($PreferredIndex -ge 0 -and $PreferredIndex -lt $list.Count) {
        $chosen = $list[$PreferredIndex]
        return [pscustomobject]@{
            Found       = $true
            IsSecondary = (-not [bool]$chosen.Primary)
            Screen      = $chosen
            Reason      = "EXPLICIT"
        }
    }

    # Auto mode: pick first non-primary screen (Monitor 2)
    $secondary = $list | Where-Object { -not [bool]$_.Primary } | Select-Object -First 1
    if ($null -ne $secondary) {
        return [pscustomobject]@{
            Found       = $true
            IsSecondary = $true
            Screen      = $secondary
            Reason      = "AUTO_SECONDARY"
        }
    }

    return [pscustomobject]@{
        Found       = $false
        IsSecondary = $false
        Screen      = $null
        Reason      = "NO_SECONDARY"
    }
}

function Build-BrowserKioskArgs {
    param(
        [Parameter(Mandatory = $true)][string]$Url,
        [Parameter(Mandatory = $true)][string]$ProfileDir,
        [int]$X = 0,
        [int]$Y = 0,
        [int]$Width = 1920,
        [int]$Height = 1080
    )
    $safeW = [Math]::Max(640, $Width)
    $safeH = [Math]::Max(480, $Height)

    return @(
        "--user-data-dir=$ProfileDir",
        "--app=$Url",
        "--kiosk",
        "--window-position=$X,$Y",
        "--window-size=$safeW,$safeH",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-session-crashed-bubble",
        "--disable-infobars",
        "--disable-features=TranslateUI",
        "--autoplay-policy=no-user-gesture-required",
        "--new-window"
    )
}

function Clamp-WindowToBounds {
    param(
        [double]$Left,
        [double]$Top,
        [double]$Width,
        [double]$Height,
        [double]$WorkX,
        [double]$WorkY,
        [double]$WorkWidth,
        [double]$WorkHeight
    )
    $maxLeft = $WorkX + [Math]::Max(0, $WorkWidth - $Width)
    $maxTop = $WorkY + [Math]::Max(0, $WorkHeight - $Height)
    $clampedLeft = [Math]::Min([Math]::Max($Left, $WorkX), $maxLeft)
    $clampedTop = [Math]::Min([Math]::Max($Top, $WorkY), $maxTop)
    return [pscustomobject]@{
        Left = [Math]::Round($clampedLeft)
        Top  = [Math]::Round($clampedTop)
    }
}

function Format-TvStatusSummary {
    param(
        [bool]$ScreenFound,
        [bool]$IsSecondary,
        [bool]$BrowserRunning,
        [bool]$KeepAwakeActive
    )
    if (-not $ScreenFound) {
        return [pscustomobject]@{
            Tone = "warn"
            Text = "未偵測到第 2 個螢幕（等待接駁無線 HDMI／延伸螢幕）"
        }
    }
    if (-not $BrowserRunning) {
        return [pscustomobject]@{
            Tone = "stopped"
            Text = "看板已暫停播放（按「啟動看板」隨時恢復）"
        }
    }
    $awakeSuffix = if ($KeepAwakeActive) { " · 防熄 Mon 已啟動" } else { "" }
    if ($IsSecondary) {
        return [pscustomobject]@{
            Tone = "ok"
            Text = "第 2 個 Mon 全螢幕播放中$awakeSuffix"
        }
    }
    return [pscustomobject]@{
        Tone = "warn"
        Text = "測試播放中（主螢幕）$awakeSuffix"
    }
}

function Get-DefaultTvPlayerConfig {
    param(
        [string]$DefaultUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/"
    )
    return [ordered]@{
        boardUrl             = $DefaultUrl
        preferredScreenIndex = -1
        keepAwake            = $true
        panelTopmost         = $true
        autoStartPlayback    = $true
        panelLeft            = -1
        panelTop             = -1
        previewExpanded      = $true
    }
}

function Load-TvPlayerConfig {
    param(
        [string]$ConfigPath,
        [string]$DefaultUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/"
    )
    $cfg = Get-DefaultTvPlayerConfig -DefaultUrl $DefaultUrl
    if (-not $ConfigPath -or -not (Test-Path $ConfigPath)) {
        return $cfg
    }
    try {
        $raw = Get-Content -Path $ConfigPath -Raw -Encoding UTF8
        if (-not $raw) { return $cfg }
        $parsed = $raw | ConvertFrom-Json
        if ($null -ne $parsed) {
            if ($parsed.boardUrl) {
                $norm = Normalize-DashboardUrl -RawUrl ([string]$parsed.boardUrl) -DefaultUrl $DefaultUrl
                if ($norm) { $cfg.boardUrl = $norm }
            }
            if ($null -ne $parsed.preferredScreenIndex) { $cfg.preferredScreenIndex = [int]$parsed.preferredScreenIndex }
            if ($null -ne $parsed.keepAwake) { $cfg.keepAwake = [bool]$parsed.keepAwake }
            if ($null -ne $parsed.panelTopmost) { $cfg.panelTopmost = [bool]$parsed.panelTopmost }
            if ($null -ne $parsed.autoStartPlayback) { $cfg.autoStartPlayback = [bool]$parsed.autoStartPlayback }
            if ($null -ne $parsed.panelLeft) { $cfg.panelLeft = [double]$parsed.panelLeft }
            if ($null -ne $parsed.panelTop) { $cfg.panelTop = [double]$parsed.panelTop }
            if ($null -ne $parsed.previewExpanded) { $cfg.previewExpanded = [bool]$parsed.previewExpanded }
        }
    } catch {
        # Corrupt JSON falls back cleanly to defaults
    }
    return $cfg
}

function Save-TvPlayerConfig {
    param(
        [Parameter(Mandatory = $true)][string]$ConfigPath,
        [Parameter(Mandatory = $true)]$Config
    )
    $dir = Split-Path -Path $ConfigPath -Parent
    if ($dir -and -not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    $json = $Config | ConvertTo-Json -Depth 4
    [System.IO.File]::WriteAllText($ConfigPath, $json, (New-Object System.Text.UTF8Encoding($false)))
}
