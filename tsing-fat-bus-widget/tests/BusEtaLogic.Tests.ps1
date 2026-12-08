# Automated unit tests for BusEtaLogic.ps1
$ErrorActionPreference = "Stop"

$scriptRoot = Split-Path -Parent $PSScriptRoot
$logicPath = Join-Path $scriptRoot "BusEtaLogic.ps1"

$passed = 0
$failed = 0

function Assert-True {
    param([bool]$Condition, [string]$Name, [string]$Detail = "")
    if ($Condition) {
        $script:passed++
        Write-Host "  [PASS] $Name" -ForegroundColor Green
    } else {
        $script:failed++
        Write-Host "  [FAIL] $Name :: $Detail" -ForegroundColor Red
    }
}

function Assert-Equal {
    param($Actual, $Expected, [string]$Name)
    $ok = ($Actual -eq $Expected)
    Assert-True -Condition $ok -Name $Name -Detail "Expected '$Expected', got '$Actual'"
}

if (-not (Test-Path $logicPath)) {
    Write-Host "[FAIL] BusEtaLogic.ps1 not found at $logicPath" -ForegroundColor Red
    exit 1
}

. $logicPath

Write-Host "Running BusEtaLogic.Tests.ps1..."

# Test 1: Get-WidgetRoutesConfig exposes verified Tsing Fat St & Nearby stops
$cfg = Get-WidgetRoutesConfig
Assert-Equal -Actual $cfg.TerminusKmb.Count -Expected 3 -Name "Terminus KMB has 3 routes (253/52P/261X)"
Assert-Equal -Actual $cfg.TerminusMtrK51.Count -Expected 2 -Name "Terminus MTR K51 has 2 directions (D055/U205)"
Assert-Equal -Actual $cfg.TerminusMtrK51[0].StopId -Expected "K51-D055" -Name "K51 Fu Tai stopId is K51-D055"
Assert-Equal -Actual $cfg.TerminusMtrK51[1].StopId -Expected "K51-U205" -Name "K51 Tai Lam stopId is K51-U205"
Assert-Equal -Actual $cfg.NearbyStopId -Expected "9DC117C78DBDB1A7" -Name "Nearby stopId is Aeon/Aegean Coast"

# Test 2: Get-KmbRouteEta filters dir=O, skips past/duplicate, formats countdown + HH:mm
$now = [DateTimeOffset]::Parse("2026-12-08T17:48:00+08:00")
$kmbRows = @(
    [pscustomobject]@{ route = "261X"; dir = "I"; dest_tc = "屯門市中心"; eta = "2026-12-08T17:50:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "261X"; dir = "O"; dest_tc = "粉嶺(祥華)"; eta = "2026-12-08T17:45:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "261X"; dir = "O"; dest_tc = "粉嶺(祥華)"; eta = "2026-12-08T17:48:20+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "261X"; dir = "O"; dest_tc = "粉嶺(祥華)"; eta = "2026-12-08T17:48:20+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "261X"; dir = "O"; dest_tc = "粉嶺(祥華)"; eta = "2026-12-08T18:04:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "261X"; dir = "O"; dest_tc = "粉嶺(祥華)"; eta = "2026-12-08T18:16:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "261X"; dir = "O"; dest_tc = "粉嶺(祥華)"; eta = "2026-12-08T18:30:00+08:00"; rmk_tc = "" }
)
$res261 = Get-KmbRouteEta -EtaRows $kmbRows -Route "261X" -Now $now -FallbackDest "粉嶺(祥華)" -FallbackNote "早晚繁忙"
Assert-True -Condition $res261.HasEta -Name "KMB 261X HasEta is true"
Assert-Equal -Actual $res261.Dest -Expected "粉嶺(祥華)" -Name "KMB 261X uses outbound dest"
Assert-Equal -Actual $res261.Etas.Count -Expected 3 -Name "KMB 261X caps at 3 deduplicated departures"
Assert-Equal -Actual $res261.PrimaryText -Expected "即將開出 (17:48)" -Name "KMB 261X formats 0 min as 即將開出 (HH:mm)"
Assert-Equal -Actual $res261.SecondaryText -Expected "16分 (18:04) · 28分 (18:16)" -Name "KMB 261X formats 2nd and 3rd departures"

# Test 3: Get-KmbRouteEta out-of-service fallback & remark handling
$emptyKmb = @(
    [pscustomobject]@{ route = "52P"; dir = "O"; dest_tc = "旺角(柏景灣)"; eta = $null; rmk_tc = "尾班車已開" }
)
$res52p = Get-KmbRouteEta -EtaRows $emptyKmb -Route "52P" -Now $now -FallbackDest "旺角(柏景灣)" -FallbackNote "平日早繁"
Assert-True -Condition (-not $res52p.HasEta) -Name "KMB 52P HasEta is false when eta is null"
Assert-Equal -Actual $res52p.PrimaryText -Expected "尾班車已開" -Name "KMB 52P surfaces KMB remark when available"

$noRows52p = Get-KmbRouteEta -EtaRows @() -Route "52P" -Now $now -FallbackDest "旺角(柏景灣)" -FallbackNote "平日早繁"
Assert-Equal -Actual $noRows52p.PrimaryText -Expected "暫無班次（平日早繁）" -Name "KMB 52P falls back to note when no rows"

# Test 4: Get-MtrK51Eta computes countdown + HH:mm from seconds and normalizes text
$mtrJson = [pscustomobject]@{
    busStop = @(
        [pscustomobject]@{
            busStopId = "K51-D055"
            bus = @(
                [pscustomobject]@{ departureTimeInSecond = "240"; arrivalTimeInSecond = "240"; departureTimeText = "4 分鐘"; arrivalTimeText = "4 分鐘" }
                [pscustomobject]@{ departureTimeInSecond = "960"; arrivalTimeInSecond = "960"; departureTimeText = "16 分鐘"; arrivalTimeText = "16 分鐘" }
                [pscustomobject]@{ departureTimeInSecond = "1680"; arrivalTimeInSecond = "1680"; departureTimeText = "28 分鐘"; arrivalTimeText = "28 分鐘" }
            )
        }
        [pscustomobject]@{
            busStopId = "K51-U205"
            bus = @(
                [pscustomobject]@{ departureTimeInSecond = "30"; arrivalTimeInSecond = "30"; departureTimeText = "即將到站"; arrivalTimeText = "即將到站" }
            )
        }
    )
}
$resK51Down = Get-MtrK51Eta -ScheduleObj $mtrJson -StopId "K51-D055" -DestLabel "富泰（經屯門／兆康站）" -Now $now
Assert-True -Condition $resK51Down.HasEta -Name "MTR K51-D055 HasEta is true"
Assert-Equal -Actual $resK51Down.PrimaryText -Expected "4分 (17:52)" -Name "MTR K51-D055 shows countdown + computed HH:mm"
Assert-Equal -Actual $resK51Down.SecondaryText -Expected "16分 (18:04) · 28分 (18:16)" -Name "MTR K51-D055 shows 2nd and 3rd departures"

$resK51Up = Get-MtrK51Eta -ScheduleObj $mtrJson -StopId "K51-U205" -DestLabel "大欖" -Now $now
Assert-Equal -Actual $resK51Up.PrimaryText -Expected "即將到站 (17:48)" -Name "MTR K51-U205 preserves 即將到站 with HH:mm"

$resK51Missing = Get-MtrK51Eta -ScheduleObj ([pscustomobject]@{ busStop = @() }) -StopId "K51-D055" -DestLabel "富泰" -Now $now
Assert-True -Condition (-not $resK51Missing.HasEta) -Name "MTR K51 missing stop HasEta is false"
Assert-Equal -Actual $resK51Missing.PrimaryText -Expected "暫無班次" -Name "MTR K51 missing stop shows 暫無班次"

# Test 5: KMB circular route 253 filters ExpectedSeq=1 and excludes terminating seq=14
$circular253 = @(
    [pscustomobject]@{ route = "253"; dir = "O"; seq = 14; dest_tc = "屯門公路轉車站(循環線)"; eta = "2026-12-08T17:52:00+08:00"; rmk_tc = "" }
    [pscustomobject]@{ route = "253"; dir = "O"; seq = 1;  dest_tc = "屯門公路轉車站(循環線)"; eta = "2026-12-08T18:05:00+08:00"; rmk_tc = "原定班次" }
    [pscustomobject]@{ route = "253"; dir = "O"; seq = 14; dest_tc = "屯門公路轉車站(循環線)"; eta = "2026-12-08T18:20:00+08:00"; rmk_tc = "" }
)
$res253 = Get-KmbRouteEta -EtaRows $circular253 -Route "253" -Now $now -FallbackDest "屯門公路轉車站(循環線)" -FallbackNote "全日循環線" -ExpectedSeq 1
Assert-True -Condition $res253.HasEta -Name "KMB 253 seq=1 HasEta is true"
Assert-Equal -Actual $res253.Etas.Count -Expected 1 -Name "KMB 253 excludes seq=14 terminating arrivals"
Assert-Equal -Actual $res253.PrimaryText -Expected "17分 (18:05)" -Name "KMB 253 primary ETA is real seq=1 departure (18:05)"
Assert-Equal -Actual $cfg.TerminusKmb[0].ExpectedSeq -Expected 1 -Name "Config sets ExpectedSeq=1 for circular route 253"

# Test 6: MTR K51 captures busRemark and stop-level suspension/status remarks
$mtrRemarkJson = [pscustomobject]@{
    busStop = @(
        [pscustomobject]@{
            busStopId = "K51-U205"
            bus = @(
                [pscustomobject]@{ departureTimeInSecond = "300"; departureTimeText = "5 分鐘"; busRemark = "受交通擠塞影響" }
            )
        }
        [pscustomobject]@{
            busStopId = "K51-D055"
            isSuspended = "1"
            busStopStatusRemarkTitle = "此站暫停服務"
            bus = @()
        }
    )
}
$resK51Rmk = Get-MtrK51Eta -ScheduleObj $mtrRemarkJson -StopId "K51-U205" -DestLabel "大欖" -Now $now
Assert-Equal -Actual $resK51Rmk.Remark -Expected "受交通擠塞影響" -Name "MTR K51 captures busRemark"
$resK51Susp = Get-MtrK51Eta -ScheduleObj $mtrRemarkJson -StopId "K51-D055" -DestLabel "富泰" -Now $now
Assert-Equal -Actual $resK51Susp.PrimaryText -Expected "此站暫停服務" -Name "MTR K51 surfaces stop-level suspension remark"

# Test 7: Resolve-RefreshState merges per-route on partial API failure & keeps previous rows on full failure
$prev = @(
    [pscustomobject]@{ RouteKey = "KMB:253"; Route = "253"; PrimaryText = "10分 (17:58)"; FetchFailed = $false }
    [pscustomobject]@{ RouteKey = "MTR:K51:K51-D055"; Route = "K51"; PrimaryText = "4分 (17:52)"; FetchFailed = $false }
)
$staleState = Resolve-RefreshState -PreviousRows $prev -NewRows @() -HadError $true
Assert-True -Condition $staleState.KeptStale -Name "Full transient error sets KeptStale=true"
Assert-Equal -Actual $staleState.Rows.Count -Expected 2 -Name "Full transient error keeps all previous rows"

$partialNew = @(
    [pscustomobject]@{ RouteKey = "KMB:253"; Route = "253"; PrimaryText = "9分 (17:58)"; FetchFailed = $false }
    [pscustomobject]@{ RouteKey = "MTR:K51:K51-D055"; Route = "K51"; PrimaryText = "更新失敗"; FetchFailed = $true }
)
$partialState = Resolve-RefreshState -PreviousRows $prev -NewRows $partialNew -HadError $true
Assert-True -Condition $partialState.KeptStale -Name "Partial failure sets KeptStale=true when restoring failed route"
Assert-Equal -Actual $partialState.Rows.Count -Expected 2 -Name "Partial failure never drops routes"
Assert-Equal -Actual $partialState.Rows[0].PrimaryText -Expected "9分 (17:58)" -Name "Partial failure updates succeeded KMB 253 route"
Assert-Equal -Actual $partialState.Rows[1].PrimaryText -Expected "4分 (17:52)" -Name "Partial failure preserves previous K51 route"

$freshRows = @([pscustomobject]@{ RouteKey = "KMB:253"; Route = "253"; PrimaryText = "2分 (17:51)"; FetchFailed = $false })
$freshState = Resolve-RefreshState -PreviousRows $prev -NewRows $freshRows -HadError $false
Assert-True -Condition (-not $freshState.KeptStale) -Name "Success sets KeptStale=false"
Assert-Equal -Actual $freshState.Rows[0].PrimaryText -Expected "2分 (17:51)" -Name "Success uses new rows"

# Test 6: Clamp-WindowPosition keeps widget inside current monitor work area
$work = @{ Left = 0; Top = 0; Width = 1920; Height = 1040 }
$clamped = Clamp-WindowPosition -Left 5000 -Top -200 -Width 356 -Height 420 -WorkArea $work
Assert-Equal -Actual $clamped.Left -Expected 1552 -Name "Clamp-WindowPosition clamps excessive Left with 12px margin"
Assert-Equal -Actual $clamped.Top -Expected 12 -Name "Clamp-WindowPosition clamps negative Top to 12px margin"

# Test 7: Settings save/load round-trip and corrupt JSON fallback
$tmpSettings = Join-Path $env:TEMP ("tsingfat_bus_test_" + [guid]::NewGuid().ToString("N") + ".json")
try {
    $def = Load-WidgetSettings -Path $tmpSettings
    Assert-Equal -Actual $def.Theme -Expected "Dark" -Name "Default theme is Dark"
    Assert-Equal -Actual $def.ActiveTab -Expected "Terminus" -Name "Default ActiveTab is Terminus"
    Assert-True -Condition (-not $def.Topmost) -Name "Default Topmost is false"

    Save-WidgetSettings -Path $tmpSettings -Settings @{ Left = 120; Top = 80; Theme = "Light"; ActiveTab = "Nearby"; Topmost = $true }
    $loaded = Load-WidgetSettings -Path $tmpSettings
    Assert-Equal -Actual ([int]$loaded.Left) -Expected 120 -Name "Settings round-trip Left"
    Assert-Equal -Actual $loaded.Theme -Expected "Light" -Name "Settings round-trip Theme"
    Assert-Equal -Actual $loaded.ActiveTab -Expected "Nearby" -Name "Settings round-trip ActiveTab"
    Assert-True -Condition ([bool]$loaded.Topmost) -Name "Settings round-trip Topmost"

    [System.IO.File]::WriteAllText($tmpSettings, "{ broken json")
    $corrupt = Load-WidgetSettings -Path $tmpSettings
    Assert-Equal -Actual $corrupt.Theme -Expected "Dark" -Name "Corrupt JSON falls back to Dark theme"
} finally {
    if (Test-Path $tmpSettings) { Remove-Item $tmpSettings -Force -ErrorAction SilentlyContinue }
}

Write-Host ""
Write-Host "Summary: $passed passed, $failed failed."
if ($failed -gt 0) { exit 1 }
exit 0
