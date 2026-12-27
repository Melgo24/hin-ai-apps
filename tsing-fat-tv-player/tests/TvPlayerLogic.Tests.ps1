# Pure logic unit tests for Tsing Fat TV Dashboard Player (PowerShell 5.1)
$ErrorActionPreference = "Stop"

. (Join-Path $PSScriptRoot "..\TvPlayerLogic.ps1")

$script:Passed = 0
$script:Failed = 0

function Assert-Equal {
    param($Actual, $Expected, [string]$Message)
    if ($Actual -eq $Expected) {
        $script:Passed++
        Write-Host "  [PASS] $Message" -ForegroundColor Green
    } else {
        $script:Failed++
        Write-Host "  [FAIL] $Message (Expected: '$Expected', Actual: '$Actual')" -ForegroundColor Red
    }
}

function Assert-True {
    param([bool]$Condition, [string]$Message)
    Assert-Equal -Actual $Condition -Expected $true -Message $Message
}

Write-Host "=== Running TvPlayerLogic Tests ==="

# 1. URL validation & normalization
$defaultUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/"
Assert-Equal (Normalize-DashboardUrl -RawUrl "" -DefaultUrl $defaultUrl) $defaultUrl "Empty URL falls back to default"
Assert-Equal (Normalize-DashboardUrl -RawUrl "  https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=abc  " -DefaultUrl $defaultUrl) "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=abc" "Trims valid https URL"
Assert-Equal (Normalize-DashboardUrl -RawUrl "javascript:alert(1)" -DefaultUrl $defaultUrl) "" "Rejects javascript: URI"
Assert-Equal (Normalize-DashboardUrl -RawUrl "file:///C:/Windows/win.ini" -DefaultUrl $defaultUrl) "" "Rejects file: URI"
Assert-Equal (Normalize-DashboardUrl -RawUrl 'https://example.com/?a="bad"' -DefaultUrl $defaultUrl) "" "Rejects URL containing double quote"
Assert-Equal (Normalize-DashboardUrl -RawUrl "https://example.com/`r`n--evil" -DefaultUrl $defaultUrl) "" "Rejects URL containing newline"

# 2. Helper: build board URL from raw CSV link, Apps Script /exec URL, or full board URL
$csvLink = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTEST/pub?gid=0&single=true&output=csv"
$builtFromCsv = Build-BoardUrlFromInput -RawInput $csvLink -BaseBoardUrl $defaultUrl
Assert-True ($builtFromCsv.StartsWith("https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=")) "Auto-wraps Google Sheets CSV link into board ?sheet= URL"
Assert-True ($builtFromCsv.Contains("2PACX-1vTEST")) "Preserves sheet identifier inside encoded ?sheet= URL"
$apiLink = "https://script.google.com/macros/s/AKfycb1234567890abcdef/exec"
$builtFromApi = Build-BoardUrlFromInput -RawInput $apiLink -BaseBoardUrl $defaultUrl
Assert-True ($builtFromApi.StartsWith("https://melgo24.github.io/hin-ai-apps/office-event-board/?api=")) "Auto-wraps Apps Script /exec link into board ?api= URL"
Assert-True ($builtFromApi.Contains("AKfycb1234567890abcdef")) "Preserves script deployment ID inside encoded ?api= URL"
$builtDirect = Build-BoardUrlFromInput -RawInput "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=xyz" -BaseBoardUrl $defaultUrl
Assert-Equal $builtDirect "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=xyz" "Passes full board URL through untouched"
$builtDirectApi = Build-BoardUrlFromInput -RawInput "https://melgo24.github.io/hin-ai-apps/office-event-board/?api=https%3A%2F%2Fscript.google.com%2Fmacros%2Fs%2FABC%2Fexec" -BaseBoardUrl $defaultUrl
Assert-Equal $builtDirectApi "https://melgo24.github.io/hin-ai-apps/office-event-board/?api=https%3A%2F%2Fscript.google.com%2Fmacros%2Fs%2FABC%2Fexec" "Passes full ?api= board URL through untouched"

# 3. Target screen selection (prefer non-primary Monitor 2)
$singleScreen = @(
    [pscustomobject]@{ Index = 0; DeviceName = "\\.\DISPLAY1"; Primary = $true; X = 0; Y = 0; Width = 1920; Height = 1080 }
)
$dualScreens = @(
    [pscustomobject]@{ Index = 0; DeviceName = "\\.\DISPLAY1"; Primary = $true; X = 0; Y = 0; Width = 1920; Height = 1080 },
    [pscustomobject]@{ Index = 1; DeviceName = "\\.\DISPLAY2"; Primary = $false; X = 1920; Y = 0; Width = 1920; Height = 1080 }
)
$dualLeftScreens = @(
    [pscustomobject]@{ Index = 0; DeviceName = "\\.\DISPLAY1"; Primary = $false; X = -1920; Y = 0; Width = 1920; Height = 1080 },
    [pscustomobject]@{ Index = 1; DeviceName = "\\.\DISPLAY2"; Primary = $true; X = 0; Y = 0; Width = 1920; Height = 1080 }
)

$resDual = Resolve-TvTargetScreen -Screens $dualScreens -PreferredIndex -1
Assert-True $resDual.Found "Dual screen auto-detect finds secondary monitor"
Assert-True $resDual.IsSecondary "Marks target as secondary monitor"
Assert-Equal $resDual.Screen.X 1920 "Selects Monitor 2 at X=1920"

$resLeft = Resolve-TvTargetScreen -Screens $dualLeftScreens -PreferredIndex -1
Assert-True $resLeft.Found "Finds secondary monitor even when placed to the left (negative X)"
Assert-Equal $resLeft.Screen.X -1920 "Handles negative X coordinate cleanly"

$resSingleAuto = Resolve-TvTargetScreen -Screens $singleScreen -PreferredIndex -1
Assert-Equal $resSingleAuto.Found $false "Auto mode reports Found=false when only primary monitor exists (prevents hijacking main monitor)"
Assert-Equal $resSingleAuto.Reason "NO_SECONDARY" "Reports NO_SECONDARY reason"

$resSingleExplicit = Resolve-TvTargetScreen -Screens $singleScreen -PreferredIndex 0
Assert-True $resSingleExplicit.Found "Explicit PreferredIndex=0 allows intentional single-screen test"
Assert-Equal $resSingleExplicit.IsSecondary $false "Marks explicit primary as IsSecondary=false"

# 4. Isolated kiosk argument builder
$argsList = Build-BrowserKioskArgs -Url "https://melgo24.github.io/hin-ai-apps/office-event-board/" -ProfileDir "C:\Users\Test\AppData\Local\TsingFatTvPlayer\Profile" -X 1920 -Y 0 -Width 1920 -Height 1080
Assert-True ($argsList -contains "--kiosk") "Includes --kiosk flag"
Assert-True ($argsList -contains "--no-first-run") "Includes --no-first-run"
Assert-True (($argsList | Where-Object { $_ -like "--user-data-dir=*" }).Count -eq 1) "Includes isolated --user-data-dir"
Assert-True (($argsList | Where-Object { $_ -like "--app=https://melgo24.github.io/hin-ai-apps/office-event-board/" }).Count -eq 1) "Includes --app=<url>"
Assert-True ($argsList -contains "--window-position=1920,0") "Includes exact window position"
Assert-True ($argsList -contains "--window-size=1920,1080") "Includes exact window size"

# 5. Controller position clamping (keep control panel safely on Primary monitor including 150% DPI scaling)
$clamped = Clamp-WindowToBounds -Left 5000 -Top -200 -Width 340 -Height 300 -WorkX 0 -WorkY 0 -WorkWidth 1920 -WorkHeight 1040
Assert-Equal $clamped.Left 1580 "Clamps right overflow back inside primary monitor"
Assert-Equal $clamped.Top 0 "Clamps top overflow back inside primary monitor"
$clampedDpi150 = Clamp-WindowToBounds -Left 1568 -Top 667 -Width 336 -Height 420 -WorkX 0 -WorkY 0 -WorkWidth 1280 -WorkHeight 688
Assert-Equal $clampedDpi150.Left 944 "Clamps 150% DPI physical-pixel X back onto Primary monitor DIP area"
Assert-Equal $clampedDpi150.Top 268 "Clamps 150% DPI physical-pixel Y back onto Primary monitor DIP area"

# 6. Status summary formatting
$stOk = Format-TvStatusSummary -ScreenFound $true -IsSecondary $true -BrowserRunning $true -KeepAwakeActive $true
Assert-Equal $stOk.Tone "ok" "Active secondary + browser + keep-awake -> ok tone"
$stNoMon = Format-TvStatusSummary -ScreenFound $false -IsSecondary $false -BrowserRunning $false -KeepAwakeActive $true
Assert-Equal $stNoMon.Tone "warn" "Disconnected Monitor 2 -> warn tone"
$stStopped = Format-TvStatusSummary -ScreenFound $true -IsSecondary $true -BrowserRunning $false -KeepAwakeActive $false
Assert-Equal $stStopped.Tone "stopped" "Stopped browser -> stopped tone"

# 7. Config load/save roundtrip in temp path
$tmpCfg = Join-Path $env:TEMP ("tvplayer_test_cfg_" + [guid]::NewGuid().ToString("N") + ".json")
try {
    Save-TvPlayerConfig -ConfigPath $tmpCfg -Config @{
        boardUrl = "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=123"
        preferredScreenIndex = -1
        keepAwake = $true
        panelTopmost = $true
        autoStartPlayback = $true
    }
    $loaded = Load-TvPlayerConfig -ConfigPath $tmpCfg -DefaultUrl $defaultUrl
    Assert-Equal $loaded.boardUrl "https://melgo24.github.io/hin-ai-apps/office-event-board/?sheet=123" "Persists and loads boardUrl cleanly"
    Assert-Equal $loaded.keepAwake $true "Persists keepAwake flag"
    Assert-Equal $loaded.preferredScreenIndex -1 "Persists preferredScreenIndex"
} finally {
    if (Test-Path $tmpCfg) { Remove-Item $tmpCfg -Force -ErrorAction SilentlyContinue }
}

Write-Host ""
Write-Host ("Total: {0} passed, {1} failed" -f $script:Passed, $script:Failed) -ForegroundColor $(if ($script:Failed -eq 0) { "Green" } else { "Red" })
if ($script:Failed -gt 0) { exit 1 }
