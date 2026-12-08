# Core bus ETA fetching, parsing, formatting, and settings helpers for Tsing Fat Street Bus Desktop Widget

function Get-WidgetRoutesConfig {
    return @{
        TerminusName = "青發街簡約公屋巴士站"
        TerminusKmb = @(
            @{ Route = "253";  StopId = "C51FDD82B9A3576E"; ExpectedSeq = 1; FallbackDest = "屯門公路轉車站(循環線)"; FallbackNote = "全日循環線" }
            @{ Route = "52P";  StopId = "D3071E4C5434ADE7"; ExpectedSeq = 0; FallbackDest = "旺角(柏景灣)";           FallbackNote = "平日早繁" }
            @{ Route = "261X"; StopId = "562DC5FB6008797C"; ExpectedSeq = 1; FallbackDest = "粉嶺(祥華)";             FallbackNote = "早晚繁忙" }
        )
        TerminusMtrK51 = @(
            @{ StopId = "K51-D055"; Dest = "富泰（經屯門／兆康站）" }
            @{ StopId = "K51-U205"; Dest = "大欖" }
        )
        NearbyName = "青山公路・愛琴灣（步3分）"
        NearbyStopId = "9DC117C78DBDB1A7"
        NearbyKmb = @(
            @{ Route = "52X"; FallbackDest = "旺角(柏景灣)";   FallbackNote = "往九龍" }
            @{ Route = "53";  FallbackDest = "荃灣(如心廣場)"; FallbackNote = "往荃灣" }
            @{ Route = "61M"; FallbackDest = "荔景(北)";       FallbackNote = "往葵青" }
            @{ Route = "252"; FallbackDest = "掃管笏(循環線)"; FallbackNote = "往掃管笏" }
        )
    }
}

function ConvertTo-HkTimeString {
    param([DateTimeOffset]$TimeValue)
    try {
        $hkTz = [System.TimeZoneInfo]::FindSystemTimeZoneById("China Standard Time")
        $hkTime = [System.TimeZoneInfo]::ConvertTime($TimeValue, $hkTz)
        return $hkTime.ToString("HH:mm")
    } catch {
        return $TimeValue.ToLocalTime().ToString("HH:mm")
    }
}

function Get-KmbRouteEta {
    param(
        [object[]]$EtaRows,
        [string]$Route,
        [DateTimeOffset]$Now = [DateTimeOffset]::Now,
        [string]$FallbackDest = "",
        [string]$FallbackNote = "",
        [int]$ExpectedSeq = 0
    )

    $targetRoute = ([string]$Route).Trim().ToUpperInvariant()
    $rows = @($EtaRows | Where-Object {
        if ($null -eq $_) { return $false }
        if (([string]$_.route).Trim().ToUpperInvariant() -ne $targetRoute) { return $false }
        if (([string]$_.dir).Trim().ToUpperInvariant() -ne "O") { return $false }
        if ($ExpectedSeq -gt 0) {
            $rowSeq = 0
            if (-not [int]::TryParse([string]$_.seq, [ref]$rowSeq) -or $rowSeq -ne $ExpectedSeq) {
                return $false
            }
        }
        return $true
    })

    $dest = $FallbackDest
    if ($rows.Count -gt 0 -and -not [string]::IsNullOrWhiteSpace([string]$rows[0].dest_tc)) {
        $dest = ([string]$rows[0].dest_tc).Trim()
    }

    $validEtas = New-Object System.Collections.ArrayList
    $seenKeys = New-Object System.Collections.Generic.HashSet[string]
    $firstRemark = ""

    foreach ($r in $rows) {
        $rmkText = ([string]$r.rmk_tc).Trim()
        if ([string]::IsNullOrEmpty($firstRemark) -and -not [string]::IsNullOrEmpty($rmkText)) {
            $firstRemark = $rmkText
        }

        if ($null -eq $r.eta -or [string]::IsNullOrWhiteSpace([string]$r.eta)) {
            continue
        }

        $parsed = [DateTimeOffset]::MinValue
        if (-not [DateTimeOffset]::TryParse([string]$r.eta, [ref]$parsed)) {
            continue
        }

        $diffMins = [int][Math]::Round(($parsed - $Now).TotalMinutes)
        if ($diffMins -lt -1) {
            continue
        }

        $mins = [Math]::Max(0, $diffMins)
        $hm = ConvertTo-HkTimeString -TimeValue $parsed
        $dedupKey = "$mins`_$hm"
        if ($seenKeys.Contains($dedupKey)) {
            continue
        }
        [void]$seenKeys.Add($dedupKey)

        $label = if ($mins -le 0) { "即將開出 ($hm)" } else { "${mins}分 ($hm)" }
        [void]$validEtas.Add([pscustomobject]@{
            Mins  = $mins
            Hm    = $hm
            Label = $label
            Rmk   = $rmkText
        })
    }

    $sorted = @($validEtas | Sort-Object -Property Mins | Select-Object -First 3)

    if ($sorted.Count -gt 0) {
        $primaryText = $sorted[0].Label
        $secondaryParts = @()
        if ($sorted.Count -gt 1) {
            for ($i = 1; $i -lt $sorted.Count; $i++) {
                $secondaryParts += $sorted[$i].Label
            }
        }
        $secondaryText = $secondaryParts -join " · "

        return [pscustomobject]@{
            RouteKey      = "KMB:$targetRoute"
            Operator      = "KMB"
            Route         = $targetRoute
            Dest          = $dest
            HasEta        = $true
            FetchFailed   = $false
            PrimaryText   = $primaryText
            SecondaryText = $secondaryText
            Remark        = $firstRemark
            Etas          = $sorted
        }
    }

    $statusText = if (-not [string]::IsNullOrEmpty($firstRemark)) {
        $firstRemark
    } elseif (-not [string]::IsNullOrWhiteSpace($FallbackNote)) {
        "暫無班次（$FallbackNote）"
    } else {
        "暫無班次"
    }

    return [pscustomobject]@{
        RouteKey      = "KMB:$targetRoute"
        Operator      = "KMB"
        Route         = $targetRoute
        Dest          = $dest
        HasEta        = $false
        FetchFailed   = $false
        PrimaryText   = $statusText
        SecondaryText = ""
        Remark        = $firstRemark
        Etas          = @()
    }
}

function Get-MtrK51Eta {
    param(
        [object]$ScheduleObj,
        [string]$StopId,
        [string]$DestLabel = "",
        [DateTimeOffset]$Now = [DateTimeOffset]::Now
    )

    $busStops = @()
    if ($null -ne $ScheduleObj -and $null -ne $ScheduleObj.busStop) {
        $busStops = @($ScheduleObj.busStop)
    }

    $matchedStop = $busStops | Where-Object { ([string]$_.busStopId) -eq $StopId } | Select-Object -First 1
    $buses = @()
    if ($null -ne $matchedStop -and $null -ne $matchedStop.bus) {
        $buses = @($matchedStop.bus)
    }

    $etas = New-Object System.Collections.ArrayList
    $firstBusRemark = ""
    foreach ($b in $buses) {
        $busRmk = ([string]$b.busRemark).Trim()
        if ([string]::IsNullOrEmpty($firstBusRemark) -and -not [string]::IsNullOrEmpty($busRmk)) {
            $firstBusRemark = $busRmk
        }

        $rawText = ([string]$b.departureTimeText).Trim()
        if ([string]::IsNullOrEmpty($rawText) -or $rawText -eq "-") {
            $rawText = ([string]$b.arrivalTimeText).Trim()
        }
        if ([string]::IsNullOrEmpty($rawText) -or $rawText -eq "-") {
            continue
        }

        $cleanText = ($rawText -replace "\s+", "")
        if ($cleanText.Contains("即將到站") -or $cleanText.Contains("即將離開")) {
            $cleanText = "即將到站"
        } else {
            $cleanText = $cleanText.Replace("分鐘", "分")
        }

        $secRaw = $b.departureTimeInSecond
        if ($null -eq $secRaw -or [string]::IsNullOrWhiteSpace([string]$secRaw)) {
            $secRaw = $b.arrivalTimeInSecond
        }

        $secVal = -1
        $hm = ""
        if ($null -ne $secRaw -and [int]::TryParse([string]$secRaw, [ref]$secVal) -and $secVal -ge 0) {
            $hm = ConvertTo-HkTimeString -TimeValue $Now.AddSeconds($secVal)
        }

        $label = if (-not [string]::IsNullOrEmpty($hm)) { "$cleanText ($hm)" } else { $cleanText }
        [void]$etas.Add([pscustomobject]@{
            Mins  = if ($secVal -ge 0) { [int][Math]::Round($secVal / 60.0) } else { $null }
            Hm    = $hm
            Label = $label
        })

        if ($etas.Count -ge 3) { break }
    }

    $top = @($etas)
    if ($top.Count -gt 0) {
        $secondaryParts = @()
        if ($top.Count -gt 1) {
            for ($i = 1; $i -lt $top.Count; $i++) {
                $secondaryParts += $top[$i].Label
            }
        }
        return [pscustomobject]@{
            RouteKey      = "MTR:K51:$StopId"
            Operator      = "MTR"
            Route         = "K51"
            Dest          = $DestLabel
            HasEta        = $true
            FetchFailed   = $false
            PrimaryText   = $top[0].Label
            SecondaryText = ($secondaryParts -join " · ")
            Remark        = $firstBusRemark
            Etas          = $top
        }
    }

    $stopStatus = ""
    if ($null -ne $matchedStop) {
        if (-not [string]::IsNullOrWhiteSpace([string]$matchedStop.busStopStatusRemarkTitle)) {
            $stopStatus = ([string]$matchedStop.busStopStatusRemarkTitle).Trim()
        } elseif (-not [string]::IsNullOrWhiteSpace([string]$matchedStop.busStopRemark)) {
            $stopStatus = ([string]$matchedStop.busStopRemark).Trim()
        } elseif (([string]$matchedStop.isSuspended).Trim() -eq "1" -or ([string]$matchedStop.isSuspended).Trim().ToLowerInvariant() -eq "true") {
            $stopStatus = "此站暫停服務"
        }
    }

    $routeStatus = ""
    if ([string]::IsNullOrEmpty($stopStatus) -and $null -ne $ScheduleObj) {
        if (-not [string]::IsNullOrWhiteSpace([string]$ScheduleObj.routeStatusRemarkTitle)) {
            $routeStatus = ([string]$ScheduleObj.routeStatusRemarkTitle).Trim()
        } elseif (-not [string]::IsNullOrWhiteSpace([string]$ScheduleObj.routeStatusRemarkContent)) {
            $routeStatus = ([string]$ScheduleObj.routeStatusRemarkContent).Trim()
        }
    }

    $fallbackText = if (-not [string]::IsNullOrEmpty($stopStatus)) {
        $stopStatus
    } elseif (-not [string]::IsNullOrEmpty($routeStatus)) {
        $routeStatus
    } else {
        "暫無班次"
    }

    return [pscustomobject]@{
        RouteKey      = "MTR:K51:$StopId"
        Operator      = "MTR"
        Route         = "K51"
        Dest          = $DestLabel
        HasEta        = $false
        FetchFailed   = $false
        PrimaryText   = $fallbackText
        SecondaryText = ""
        Remark        = $firstBusRemark
        Etas          = @()
    }
}

function Resolve-RefreshState {
    param(
        [object[]]$PreviousRows,
        [object[]]$NewRows,
        [bool]$HadError
    )

    $prev = @($PreviousRows)
    $next = @($NewRows)

    if ($HadError -and $prev.Count -gt 0 -and $next.Count -eq 0) {
        return [pscustomobject]@{
            Rows      = $prev
            KeptStale = $true
            ErrorFlag = $true
        }
    }

    if ($HadError -and $next.Count -gt 0 -and $prev.Count -gt 0) {
        $prevMap = @{}
        foreach ($p in $prev) {
            if ($null -ne $p -and -not [string]::IsNullOrEmpty([string]$p.RouteKey)) {
                $prevMap[[string]$p.RouteKey] = $p
            }
        }

        $merged = New-Object System.Collections.ArrayList
        $keptAnyStale = $false
        foreach ($n in $next) {
            $isFailed = ($null -ne $n.PSObject.Properties["FetchFailed"] -and [bool]$n.FetchFailed)
            $rk = if ($null -ne $n.PSObject.Properties["RouteKey"]) { [string]$n.RouteKey } else { "" }
            if ($isFailed -and -not [string]::IsNullOrEmpty($rk) -and $prevMap.ContainsKey($rk)) {
                [void]$merged.Add($prevMap[$rk])
                $keptAnyStale = $true
            } else {
                [void]$merged.Add($n)
            }
        }

        return [pscustomobject]@{
            Rows      = @($merged)
            KeptStale = $keptAnyStale
            ErrorFlag = $true
        }
    }

    return [pscustomobject]@{
        Rows      = $next
        KeptStale = $false
        ErrorFlag = $HadError
    }
}

function Clamp-WindowPosition {
    param(
        [double]$Left,
        [double]$Top,
        [double]$Width,
        [double]$Height,
        [hashtable]$WorkArea
    )

    $margin = 12.0
    $minLeft = [double]$WorkArea.Left + $margin
    $minTop = [double]$WorkArea.Top + $margin
    $maxLeft = [Math]::Max($minLeft, ([double]$WorkArea.Left + [double]$WorkArea.Width) - $Width - $margin)
    $maxTop = [Math]::Max($minTop, ([double]$WorkArea.Top + [double]$WorkArea.Height) - $Height - $margin)

    $clampedLeft = [Math]::Min([Math]::Max($Left, $minLeft), $maxLeft)
    $clampedTop = [Math]::Min([Math]::Max($Top, $minTop), $maxTop)

    return @{
        Left = [Math]::Round($clampedLeft)
        Top  = [Math]::Round($clampedTop)
    }
}

function Get-DefaultWidgetSettings {
    return @{
        Left      = $null
        Top       = $null
        Theme     = "Dark"
        ActiveTab = "Terminus"
        Topmost   = $false
    }
}

function Load-WidgetSettings {
    param([string]$Path)
    $defaults = Get-DefaultWidgetSettings
    if ([string]::IsNullOrWhiteSpace($Path) -or -not (Test-Path -LiteralPath $Path)) {
        return $defaults
    }
    try {
        $raw = [System.IO.File]::ReadAllText($Path, [System.Text.Encoding]::UTF8)
        $obj = $raw | ConvertFrom-Json
        if ($null -eq $obj) { return $defaults }

        if ($null -ne $obj.Left -and $obj.Left -is [ValueType]) { $defaults.Left = [double]$obj.Left }
        if ($null -ne $obj.Top -and $obj.Top -is [ValueType]) { $defaults.Top = [double]$obj.Top }
        if ($obj.Theme -in @("Dark", "Light")) { $defaults.Theme = [string]$obj.Theme }
        if ($obj.ActiveTab -in @("Terminus", "Nearby")) { $defaults.ActiveTab = [string]$obj.ActiveTab }
        if ($null -ne $obj.Topmost) { $defaults.Topmost = [bool]$obj.Topmost }
        return $defaults
    } catch {
        return $defaults
    }
}

function Save-WidgetSettings {
    param(
        [string]$Path,
        [hashtable]$Settings
    )
    if ([string]::IsNullOrWhiteSpace($Path)) { return }
    try {
        $dir = Split-Path -Parent $Path
        if (-not [string]::IsNullOrWhiteSpace($dir) -and -not (Test-Path -LiteralPath $dir)) {
            [void](New-Item -ItemType Directory -Path $dir -Force)
        }
        $json = $Settings | ConvertTo-Json -Depth 4
        [System.IO.File]::WriteAllText($Path, $json, [System.Text.UTF8Encoding]::new($false))
    } catch {
        # Non-fatal if disk is temporarily read-only
    }
}

function Invoke-FetchJsonUtf8 {
    param(
        [string]$Url,
        [string]$Method = "GET",
        [string]$BodyJson = $null,
        [int]$TimeoutMs = 8000
    )

    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.Method = $Method
    $req.Timeout = $TimeoutMs
    $req.ReadWriteTimeout = $TimeoutMs
    $req.UserAgent = "TsingFatBusWidget/1.0"
    $req.Accept = "application/json"

    if ($Method -eq "POST" -and -not [string]::IsNullOrEmpty($BodyJson)) {
        $req.ContentType = "application/json; charset=utf-8"
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($BodyJson)
        $req.ContentLength = $bytes.Length
        $reqStream = $req.GetRequestStream()
        try {
            $reqStream.Write($bytes, 0, $bytes.Length)
        } finally {
            $reqStream.Dispose()
        }
    }

    $resp = $req.GetResponse()
    try {
        $stream = $resp.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
        try {
            $text = $reader.ReadToEnd()
            if ([string]::IsNullOrWhiteSpace($text)) { return $null }
            return ($text | ConvertFrom-Json)
        } finally {
            $reader.Dispose()
            $stream.Dispose()
        }
    } finally {
        $resp.Dispose()
    }
}

function New-FailedRouteRow {
    param(
        [string]$RouteKey,
        [string]$Operator,
        [string]$Route,
        [string]$Dest
    )
    return [pscustomobject]@{
        RouteKey      = $RouteKey
        Operator      = $Operator
        Route         = $Route
        Dest          = $Dest
        HasEta        = $false
        FetchFailed   = $true
        PrimaryText   = "更新失敗"
        SecondaryText = ""
        Remark        = ""
        Etas          = @()
    }
}

function Invoke-FetchTabBusData {
    param(
        [ValidateSet("Terminus", "Nearby")]
        [string]$Tab = "Terminus",
        [DateTimeOffset]$Now = [DateTimeOffset]::Now
    )

    $cfg = Get-WidgetRoutesConfig
    $rows = New-Object System.Collections.ArrayList
    $hadError = $false
    $successCount = 0

    if ($Tab -eq "Terminus") {
        # Fetch KMB 253 first (seq=1 outbound departure only, excluding seq=14 circular arrival)
        $kmb253Cfg = $cfg.TerminusKmb[0]
        try {
            $json253 = Invoke-FetchJsonUtf8 -Url ("https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/" + $kmb253Cfg.StopId)
            $data253 = if ($null -ne $json253 -and $null -ne $json253.data) { @($json253.data) } else { @() }
            [void]$rows.Add((Get-KmbRouteEta -EtaRows $data253 -Route $kmb253Cfg.Route -Now $Now -FallbackDest $kmb253Cfg.FallbackDest -FallbackNote $kmb253Cfg.FallbackNote -ExpectedSeq $kmb253Cfg.ExpectedSeq))
            $successCount++
        } catch {
            $hadError = $true
            [void]$rows.Add((New-FailedRouteRow -RouteKey ("KMB:" + $kmb253Cfg.Route) -Operator "KMB" -Route $kmb253Cfg.Route -Dest $kmb253Cfg.FallbackDest))
        }

        # Fetch MTR K51 (both directions at 青發街簡約公屋站)
        try {
            $mtrJson = Invoke-FetchJsonUtf8 -Url "https://rt.data.gov.hk/v1/transport/mtr/bus/getSchedule" -Method "POST" -BodyJson '{"language":"zh","routeName":"K51"}'
            foreach ($k51 in $cfg.TerminusMtrK51) {
                [void]$rows.Add((Get-MtrK51Eta -ScheduleObj $mtrJson -StopId $k51.StopId -DestLabel $k51.Dest -Now $Now))
            }
            $successCount++
        } catch {
            $hadError = $true
            foreach ($k51 in $cfg.TerminusMtrK51) {
                [void]$rows.Add((New-FailedRouteRow -RouteKey ("MTR:K51:" + $k51.StopId) -Operator "MTR" -Route "K51" -Dest $k51.Dest))
            }
        }

        # Fetch KMB 52P and 261X
        for ($i = 1; $i -lt $cfg.TerminusKmb.Count; $i++) {
            $kmbCfg = $cfg.TerminusKmb[$i]
            try {
                $jsonKmb = Invoke-FetchJsonUtf8 -Url ("https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/" + $kmbCfg.StopId)
                $dataKmb = if ($null -ne $jsonKmb -and $null -ne $jsonKmb.data) { @($jsonKmb.data) } else { @() }
                [void]$rows.Add((Get-KmbRouteEta -EtaRows $dataKmb -Route $kmbCfg.Route -Now $Now -FallbackDest $kmbCfg.FallbackDest -FallbackNote $kmbCfg.FallbackNote -ExpectedSeq $kmbCfg.ExpectedSeq))
                $successCount++
            } catch {
                $hadError = $true
                [void]$rows.Add((New-FailedRouteRow -RouteKey ("KMB:" + $kmbCfg.Route) -Operator "KMB" -Route $kmbCfg.Route -Dest $kmbCfg.FallbackDest))
            }
        }
    } else {
        # Nearby stop: Castle Peak Rd - Aegean Coast (single KMB stop-eta call)
        try {
            $jsonNearby = Invoke-FetchJsonUtf8 -Url ("https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/" + $cfg.NearbyStopId)
            $dataNearby = if ($null -ne $jsonNearby -and $null -ne $jsonNearby.data) { @($jsonNearby.data) } else { @() }
            foreach ($routeCfg in $cfg.NearbyKmb) {
                [void]$rows.Add((Get-KmbRouteEta -EtaRows $dataNearby -Route $routeCfg.Route -Now $Now -FallbackDest $routeCfg.FallbackDest -FallbackNote $routeCfg.FallbackNote))
            }
            $successCount++
        } catch {
            $hadError = $true
            foreach ($routeCfg in $cfg.NearbyKmb) {
                [void]$rows.Add((New-FailedRouteRow -RouteKey ("KMB:" + $routeCfg.Route) -Operator "KMB" -Route $routeCfg.Route -Dest $routeCfg.FallbackDest))
            }
        }
    }

    return [pscustomobject]@{
        Tab          = $Tab
        Rows         = @($rows)
        HadError     = $hadError
        SuccessCount = $successCount
        UpdatedAt    = $Now
    }
}
