# Unit tests for BusEtaLogic.ps1 (Hong Kong Bus Stop Real-Time Desktop Widget)
# Run: powershell -NoProfile -ExecutionPolicy Bypass -File tsing-fat-bus-widget/tests/BusEtaLogic.Tests.ps1

$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$logicPath = Join-Path (Split-Path -Parent $scriptDir) "BusEtaLogic.ps1"
$widgetPath = Join-Path (Split-Path -Parent $scriptDir) "BusWidget.ps1"

. $logicPath

$script:passed = 0
$script:failed = 0

function Assert-Equal {
    param($Expected, $Actual, [string]$Message)
    if ($Expected -eq $Actual) {
        $script:passed++
    } else {
        $script:failed++
        Write-Host "[FAIL] $Message | Expected: '$Expected' | Actual: '$Actual'" -ForegroundColor Red
    }
}

function Assert-True {
    param([bool]$Condition, [string]$Message)
    if ($Condition) {
        $script:passed++
    } else {
        $script:failed++
        Write-Host "[FAIL] $Message" -ForegroundColor Red
    }
}

# 1. Default stops config
$defaults = Get-DefaultStopsConfig
Assert-Equal 2 $defaults.Count "Default stops config has 2 stops"
Assert-True (-not [string]::IsNullOrWhiteSpace($defaults[0].StopId)) "First default stop has StopId"
Assert-True (-not [string]::IsNullOrWhiteSpace($defaults[1].StopId)) "Second default stop has StopId"

# 2. Natural route sorting
Assert-True ((Get-RouteSortKey "52X") -lt (Get-RouteSortKey "53")) "52X sorts before 53"
Assert-True ((Get-RouteSortKey "53") -lt (Get-RouteSortKey "252")) "53 sorts before 252"
Assert-True ((Get-RouteSortKey "252") -lt (Get-RouteSortKey "252B")) "252 sorts before 252B"
Assert-True ((Get-RouteSortKey "253") -lt (Get-RouteSortKey "A33")) "Numeric route sorts before letter-prefix route"

# 3. Dynamic all-routes grouping, dedup, active-first ordering, and HideNoService
$now = [DateTimeOffset]::Parse("2026-12-15T18:00:00+08:00")
$sampleRows = @(
    # Route 252 going to two different destinations + duplicate service_type
    [pscustomobject]@{ route = "252"; dir = "O"; seq = 21; dest_tc = "掃管笏(循環線)"; eta = "2026-12-15T18:10:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "252"; dir = "O"; seq = 21; dest_tc = "掃管笏(循環線)"; eta = "2026-12-15T18:10:00+08:00"; rmk_tc = "原定班次" }
    [pscustomobject]@{ route = "252"; dir = "O"; seq = 21; dest_tc = "掃管笏(循環線)"; eta = "2026-12-15T18:25:00+08:00"; rmk_tc = "原定班次" }
    [pscustomobject]@{ route = "252"; dir = "O"; seq = 10; dest_tc = "屯門公路轉車站"; eta = "2026-12-15T18:05:00+08:00"; rmk_tc = "" }
    # Route 52X with imminent arrival + past ETA (should be filtered out) + 4th ETA (capped to 3)
    [pscustomobject]@{ route = "52X"; dir = "O"; seq = 13; dest_tc = "旺角(柏景灣)"; eta = "2026-12-15T17:55:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "52X"; dir = "O"; seq = 13; dest_tc = "旺角(柏景灣)"; eta = "2026-12-15T18:00:20+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "52X"; dir = "O"; seq = 13; dest_tc = "旺角(柏景灣)"; eta = "2026-12-15T18:12:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "52X"; dir = "O"; seq = 13; dest_tc = "旺角(柏景灣)"; eta = "2026-12-15T18:22:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "52X"; dir = "O"; seq = 13; dest_tc = "旺角(柏景灣)"; eta = "2026-12-15T18:32:00+08:00"; rmk_tc = "" }
    # Route 52P with no ETA currently (peak only)
    [pscustomobject]@{ route = "52P"; dir = "O"; seq = 9; dest_tc = "旺角(柏景灣)"; eta = $null; rmk_tc = "尾班車已過" }
    # Route A33 with no ETA and no remark
    [pscustomobject]@{ route = "A33"; dir = "O"; seq = 5; dest_tc = "機場(地面運輸中心)"; eta = ""; rmk_tc = "" }
)

$allRoutes = Get-KmbStopAllRoutesEta -EtaRows $sampleRows -Now $now -HideNoService $false
Assert-Equal 5 $allRoutes.Count "Discovers all 5 unique route+destination groups"
Assert-Equal "52X" $allRoutes[0].Route "Active 52X sorted first"
Assert-Equal $true $allRoutes[0].HasEta "52X HasEta is true"
Assert-Equal "即將到達 (18:00)" $allRoutes[0].PrimaryText "52X primary ETA formats 0 min as 即將到達"
Assert-Equal "12分 (18:12) · 22分 (18:22)" $allRoutes[0].SecondaryText "52X secondary ETA shows next 2 departures and caps at 3 total"
Assert-Equal "252" $allRoutes[1].Route "Active 252 sorted after 52X"
Assert-Equal "252" $allRoutes[2].Route "Second destination of 252 preserved as separate group"
$route252Sg = $allRoutes | Where-Object { $_.Route -eq "252" -and $_.Dest -eq "掃管笏(循環線)" } | Select-Object -First 1
Assert-Equal 2 $route252Sg.Etas.Count "Duplicate 18:10 ETA deduplicated to 2 distinct departures"
Assert-Equal "52P" $allRoutes[3].Route "Inactive 52P placed after active routes"
Assert-Equal $false $allRoutes[3].HasEta "52P HasEta is false"
Assert-Equal "尾班車已過" $allRoutes[3].PrimaryText "52P uses rmk_tc when no ETA"
Assert-Equal "A33" $allRoutes[4].Route "Inactive A33 sorted last"
Assert-Equal "暫無班次" $allRoutes[4].PrimaryText "A33 falls back to 暫無班次"

$activeOnly = Get-KmbStopAllRoutesEta -EtaRows $sampleRows -Now $now -HideNoService $true
Assert-Equal 3 $activeOnly.Count "HideNoService filters out routes with no upcoming ETA"

# 4. Stop search & disambiguation
$mockStops = @(
    [pscustomobject]@{ stop = "9DC117C78DBDB1A7"; name_tc = "愛琴灣"; name_en = "AEGEAN COAST" }
    [pscustomobject]@{ stop = "112233445566AABB"; name_tc = "愛琴灣"; name_en = "AEGEAN COAST" }
    [pscustomobject]@{ stop = "C88E34E485B43EFB"; name_tc = "尖沙咀碼頭,海港城"; name_en = "STAR FERRY, HARBOUR CITY" }
    [pscustomobject]@{ stop = "AAAA111122223333"; name_tc = "屯門市中心總站 (TM911)"; name_en = "TUEN MUN CENTRAL BUS TERMINUS" }
)

$hitAegean = @(Search-KmbStops -Stops $mockStops -Query "愛琴灣")
Assert-Equal 2 $hitAegean.Count "Search finds both road-side stops for 愛琴灣"
Assert-True ($hitAegean[0].DisplayName -match '\[[A-F0-9]{4}\]$') "Duplicate stop names get 4-char ID suffix for disambiguation"

$hitEn = @(Search-KmbStops -Stops $mockStops -Query "star ferry")
Assert-Equal 1 $hitEn.Count "Search matches English stop name case-insensitively"
Assert-Equal "尖沙咀碼頭,海港城" $hitEn[0].DisplayName "Unique stop name has no unnecessary suffix"

$hitEmpty = @(Search-KmbStops -Stops $mockStops -Query "   ")
Assert-Equal 0 $hitEmpty.Count "Empty search query returns empty array"

# 5. Tab label formatting
Assert-Equal "屯門市中心總站" (Format-StopTabLabel "屯門市中心總站 (TM911)") "Strips trailing stop code in parentheses"
Assert-Equal "尖沙咀碼頭,海港…" (Format-StopTabLabel "尖沙咀碼頭,海港城") "Truncates long stop names cleanly to 8 chars + ellipsis"

# 6. Resolve-RefreshState stale preservation
$prev = @([pscustomobject]@{ RouteKey = "KMB:52X:O:旺角"; PrimaryText = "5分 (18:05)" })
$staleRes = Resolve-RefreshState -PreviousRows $prev -NewRows @() -HadError $true
Assert-Equal $true $staleRes.KeptStale "Preserves previous rows when network refresh fails"
Assert-Equal 1 $staleRes.Rows.Count "Stale row count matches previous"

# 7. Clamp-WindowPosition
$wa = @{ Left = 0; Top = 0; Width = 1920; Height = 1040 }
$pos = Clamp-WindowPosition -Left 5000 -Top -200 -Width 390 -Height 440 -WorkArea $wa
Assert-Equal 1518 $pos.Left "Clamps off-screen right X to work area"
Assert-Equal 12 $pos.Top "Clamps negative Y to top margin"

# 8. Settings save/load & backwards compatibility with old settings.json
$tmpSettings = Join-Path $env:TEMP ("bus_widget_test_" + [Guid]::NewGuid().ToString("N") + ".json")
try {
    $toSave = Get-DefaultWidgetSettings
    $toSave.Theme = "Light"
    $toSave.Topmost = $true
    $toSave.HideNoService = $true
    $toSave.Left = 100
    $toSave.Top = 200
    $toSave.ActiveStopId = "C88E34E485B43EFB"
    Save-WidgetSettings -Path $tmpSettings -Settings $toSave

    $loaded = Load-WidgetSettings -Path $tmpSettings
    Assert-Equal "Light" $loaded.Theme "Loads saved Theme"
    Assert-Equal $true $loaded.Topmost "Loads saved Topmost"
    Assert-Equal $true $loaded.HideNoService "Loads saved HideNoService"
    Assert-Equal "C88E34E485B43EFB" $loaded.ActiveStopId "Loads saved ActiveStopId"
    Assert-Equal 2 $loaded.SavedStops.Count "Loads saved SavedStops array"

    # Legacy v1 settings file without SavedStops should gracefully fallback
    [System.IO.File]::WriteAllText($tmpSettings, '{"Theme":"Dark","ActiveTab":"Terminus","Topmost":true}', [System.Text.UTF8Encoding]::new($false))
    $legacyLoaded = Load-WidgetSettings -Path $tmpSettings
    Assert-Equal 2 $legacyLoaded.SavedStops.Count "Legacy settings falls back to default SavedStops"
    Assert-Equal $true $legacyLoaded.Topmost "Legacy settings preserves Topmost"
} finally {
    if (Test-Path -LiteralPath $tmpSettings) { Remove-Item -LiteralPath $tmpSettings -Force }
}

# 9. WPF XAML load smoke check
$xamlCheck = & powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File $widgetPath -CheckOnly 2>&1
Assert-Equal "XAML_LOAD_OK" (($xamlCheck | Out-String).Trim()) "BusWidget.ps1 XAML parses and loads cleanly"

Write-Host ""
Write-Host "BusEtaLogic Tests Completed: $script:passed passed, $script:failed failed." -ForegroundColor $(if ($script:failed -eq 0) { "Green" } else { "Red" })
if ($script:failed -gt 0) { exit 1 }
exit 0
