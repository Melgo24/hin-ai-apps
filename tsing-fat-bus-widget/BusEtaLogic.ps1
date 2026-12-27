# Core bus ETA fetching, stop search, dynamic all-route grouping, formatting, and settings helpers
# Hong Kong KMB / LWB Bus Stop Desktop Widget (Windows PowerShell 5.1)

function Get-DefaultStopsConfig {
    return @(
        @{ StopId = "9DC117C78DBDB1A7"; Name = "愛琴灣"; Label = "愛琴灣" }
        @{ StopId = "C88E34E485B43EFB"; Name = "尖沙咀碼頭,海港城"; Label = "尖沙咀碼頭" }
    )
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

function Get-RouteSortKey {
    param([string]$Route)
    $r = ([string]$Route).Trim().ToUpperInvariant()
    if ($r -match '^([A-Z]*)(\d+)(.*)$') {
        $prefix = $Matches[1]
        $num = [int]$Matches[2]
        $suffix = $Matches[3]
        $prefixRank = if ([string]::IsNullOrEmpty($prefix)) { "0" } else { "1_$prefix" }
        return "{0}_{1:D5}_{2}" -f $prefixRank, $num, $suffix
    }
    return "9_$r"
}

function Get-KmbStopAllRoutesEta {
    param(
        [object[]]$EtaRows,
        [DateTimeOffset]$Now = [DateTimeOffset]::Now,
        [bool]$HideNoService = $false
    )

    $groups = @{}
    $groupOrder = New-Object System.Collections.ArrayList

    foreach ($r in @($EtaRows)) {
        if ($null -eq $r) { continue }
        $route = ([string]$r.route).Trim().ToUpperInvariant()
        if ([string]::IsNullOrEmpty($route)) { continue }

        $dir = ([string]$r.dir).Trim().ToUpperInvariant()
        $dest = ([string]$r.dest_tc).Trim()
        if ([string]::IsNullOrEmpty($dest)) {
            $dest = ([string]$r.dest_en).Trim()
        }
        if ([string]::IsNullOrEmpty($dest)) {
            $dest = "--"
        }

        $groupKey = "KMB:${route}:${dir}:${dest}"
        if (-not $groups.ContainsKey($groupKey)) {
            $groups[$groupKey] = [pscustomobject]@{
                RouteKey = $groupKey
                Route    = $route
                Dir      = $dir
                Dest     = $dest
                Rows     = (New-Object System.Collections.ArrayList)
            }
            [void]$groupOrder.Add($groupKey)
        }
        [void]$groups[$groupKey].Rows.Add($r)
    }

    $results = New-Object System.Collections.ArrayList

    foreach ($gk in $groupOrder) {
        $g = $groups[$gk]
        $validEtas = New-Object System.Collections.ArrayList
        $seenKeys = New-Object System.Collections.Generic.HashSet[string]
        $firstRemark = ""

        foreach ($r in $g.Rows) {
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

            $label = if ($mins -le 0) { "即將到達 ($hm)" } else { "${mins}分 ($hm)" }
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

            [void]$results.Add([pscustomobject]@{
                RouteKey      = $g.RouteKey
                Operator      = "KMB"
                Route         = $g.Route
                Dir           = $g.Dir
                Dest          = $g.Dest
                HasEta        = $true
                FetchFailed   = $false
                PrimaryText   = $primaryText
                SecondaryText = $secondaryText
                Remark        = $firstRemark
                Etas          = $sorted
                SortKey       = (Get-RouteSortKey -Route $g.Route)
            })
        } elseif (-not $HideNoService) {
            $statusText = if (-not [string]::IsNullOrEmpty($firstRemark)) {
                $firstRemark
            } else {
                "暫無班次"
            }

            [void]$results.Add([pscustomobject]@{
                RouteKey      = $g.RouteKey
                Operator      = "KMB"
                Route         = $g.Route
                Dir           = $g.Dir
                Dest          = $g.Dest
                HasEta        = $false
                FetchFailed   = $false
                PrimaryText   = $statusText
                SecondaryText = ""
                Remark        = $firstRemark
                Etas          = @()
                SortKey       = (Get-RouteSortKey -Route $g.Route)
            })
        }
    }

    # Active routes first, then natural route number sort
    $ordered = @($results | Sort-Object -Property @{ Expression = { if ($_.HasEta) { 0 } else { 1 } } }, @{ Expression = { $_.SortKey } }, @{ Expression = { $_.Dest } })
    return $ordered
}

function Search-KmbStops {
    param(
        [object[]]$Stops,
        [string]$Query,
        [int]$Limit = 40
    )

    $q = ([string]$Query).Trim()
    if ([string]::IsNullOrEmpty($q)) {
        return @()
    }

    $qLower = $q.ToLowerInvariant()
    $matches = New-Object System.Collections.ArrayList

    foreach ($s in @($Stops)) {
        if ($null -eq $s) { continue }
        $sid = ([string]$s.stop).Trim()
        if ([string]::IsNullOrEmpty($sid)) { continue }
        $tc = ([string]$s.name_tc).Trim()
        $en = ([string]$s.name_en).Trim()

        if ($tc.ToLowerInvariant().Contains($qLower) -or $en.ToLowerInvariant().Contains($qLower) -or $sid.ToLowerInvariant().Contains($qLower)) {
            [void]$matches.Add([pscustomobject]@{
                StopId  = $sid
                Name    = if (-not [string]::IsNullOrEmpty($tc)) { $tc } else { $en }
                NameEn  = $en
                IsExact = ($tc -eq $q -or $tc.StartsWith($q, [System.StringComparison]::OrdinalIgnoreCase))
            })
        }
    }

    $sorted = @($matches | Sort-Object -Property @{ Expression = { if ($_.IsExact) { 0 } else { 1 } } }, @{ Expression = { $_.Name.Length } }, @{ Expression = { $_.Name } } | Select-Object -First $Limit)

    # Disambiguate stops sharing the exact same Chinese name (e.g. opposite road sides or bays)
    $nameCounts = @{}
    foreach ($m in $sorted) {
        if (-not $nameCounts.ContainsKey($m.Name)) { $nameCounts[$m.Name] = 0 }
        $nameCounts[$m.Name]++
    }

    $output = New-Object System.Collections.ArrayList
    foreach ($m in $sorted) {
        $tail = if ($m.StopId.Length -ge 4) { $m.StopId.Substring($m.StopId.Length - 4) } else { $m.StopId }
        $displayName = if ($nameCounts[$m.Name] -gt 1) { "$($m.Name) [$tail]" } else { $m.Name }
        [void]$output.Add([pscustomobject]@{
            StopId      = $m.StopId
            Name        = $m.Name
            NameEn      = $m.NameEn
            DisplayName = $displayName
        })
    }

    return @($output)
}

function Format-StopTabLabel {
    param([string]$Name)
    $clean = ([string]$Name).Trim()
    # Strip trailing parenthetical stop codes like (TM911) to keep tabs compact
    $clean = ($clean -replace '\s*[\(（][A-Za-z0-9\-]{2,8}[\)）]\s*$', '').Trim()
    if ($clean.Length -gt 8) {
        return $clean.Substring(0, 8) + "…"
    }
    if ([string]::IsNullOrEmpty($clean)) { return "巴士站" }
    return $clean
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
    $defaultStops = Get-DefaultStopsConfig
    return @{
        Left          = $null
        Top           = $null
        Theme         = "Dark"
        Topmost       = $false
        HideNoService = $false
        ActiveStopId  = [string]$defaultStops[0].StopId
        SavedStops    = @($defaultStops)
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
        if ($null -ne $obj.Topmost) { $defaults.Topmost = [bool]$obj.Topmost }
        if ($null -ne $obj.HideNoService) { $defaults.HideNoService = [bool]$obj.HideNoService }

        if ($null -ne $obj.SavedStops) {
            $parsedStops = New-Object System.Collections.ArrayList
            $seenIds = New-Object System.Collections.Generic.HashSet[string]
            foreach ($st in @($obj.SavedStops)) {
                if ($null -eq $st) { continue }
                $sid = ([string]$st.StopId).Trim()
                $sname = ([string]$st.Name).Trim()
                if ([string]::IsNullOrEmpty($sid) -or [string]::IsNullOrEmpty($sname)) { continue }
                if ($seenIds.Contains($sid)) { continue }
                [void]$seenIds.Add($sid)
                $slabel = if (-not [string]::IsNullOrWhiteSpace([string]$st.Label)) { ([string]$st.Label).Trim() } else { Format-StopTabLabel -Name $sname }
                [void]$parsedStops.Add(@{
                    StopId = $sid
                    Name   = $sname
                    Label  = $slabel
                })
            }
            if ($parsedStops.Count -gt 0) {
                $defaults.SavedStops = @($parsedStops)
            }
        }

        if (-not [string]::IsNullOrWhiteSpace([string]$obj.ActiveStopId)) {
            $candidateId = ([string]$obj.ActiveStopId).Trim()
            $exists = @($defaults.SavedStops | Where-Object { $_.StopId -eq $candidateId }).Count -gt 0
            if ($exists) {
                $defaults.ActiveStopId = $candidateId
            } else {
                $defaults.ActiveStopId = [string]$defaults.SavedStops[0].StopId
            }
        } else {
            $defaults.ActiveStopId = [string]$defaults.SavedStops[0].StopId
        }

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
        $json = $Settings | ConvertTo-Json -Depth 5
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
        [int]$TimeoutMs = 10000
    )

    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.Method = $Method
    $req.Timeout = $TimeoutMs
    $req.ReadWriteTimeout = $TimeoutMs
    $req.UserAgent = "HkBusStopWidget/2.0"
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

function Get-KmbStopCatalog {
    param(
        [string]$CachePath,
        [switch]$ForceRefresh,
        [int]$MaxAgeDays = 7
    )

    if (-not $ForceRefresh -and -not [string]::IsNullOrWhiteSpace($CachePath) -and (Test-Path -LiteralPath $CachePath)) {
        try {
            $fi = Get-Item -LiteralPath $CachePath
            if (([DateTime]::Now - $fi.LastWriteTime).TotalDays -lt $MaxAgeDays) {
                $raw = [System.IO.File]::ReadAllText($CachePath, [System.Text.Encoding]::UTF8)
                $cached = $raw | ConvertFrom-Json
                if ($null -ne $cached -and $null -ne $cached.Stops -and @($cached.Stops).Count -gt 0) {
                    return @($cached.Stops)
                }
            }
        } catch {
            # Fall through to network fetch
        }
    }

    $json = Invoke-FetchJsonUtf8 -Url "https://data.etabus.gov.hk/v1/transport/kmb/stop" -TimeoutMs 15000
    $rawStops = if ($null -ne $json -and $null -ne $json.data) { @($json.data) } else { @() }
    $slim = New-Object System.Collections.ArrayList
    foreach ($s in $rawStops) {
        if ($null -eq $s -or [string]::IsNullOrWhiteSpace([string]$s.stop)) { continue }
        [void]$slim.Add([pscustomobject]@{
            stop    = ([string]$s.stop).Trim()
            name_tc = ([string]$s.name_tc).Trim()
            name_en = ([string]$s.name_en).Trim()
        })
    }

    $stopsArr = @($slim)
    if ($stopsArr.Count -gt 0 -and -not [string]::IsNullOrWhiteSpace($CachePath)) {
        try {
            $payload = @{
                UpdatedAt = [DateTimeOffset]::Now.ToString("o")
                Stops     = $stopsArr
            } | ConvertTo-Json -Depth 4 -Compress
            [System.IO.File]::WriteAllText($CachePath, $payload, [System.Text.UTF8Encoding]::new($false))
        } catch {
            # Non-fatal cache write error
        }
    }

    return $stopsArr
}

function Invoke-FetchStopBusData {
    param(
        [string]$StopId,
        [DateTimeOffset]$Now = [DateTimeOffset]::Now,
        [bool]$HideNoService = $false
    )

    if ([string]::IsNullOrWhiteSpace($StopId)) {
        return [pscustomobject]@{
            StopId       = ""
            Rows         = @()
            HadError     = $true
            TotalRoutes  = 0
            ActiveRoutes = 0
            UpdatedAt    = $Now
        }
    }

    try {
        $json = Invoke-FetchJsonUtf8 -Url ("https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/" + $StopId.Trim())
        $data = if ($null -ne $json -and $null -ne $json.data) { @($json.data) } else { @() }
        $allRows = Get-KmbStopAllRoutesEta -EtaRows $data -Now $Now -HideNoService $false
        $activeCount = @($allRows | Where-Object { $_.HasEta }).Count
        $displayRows = if ($HideNoService) { @($allRows | Where-Object { $_.HasEta }) } else { $allRows }

        return [pscustomobject]@{
            StopId       = $StopId.Trim()
            Rows         = @($displayRows)
            HadError     = $false
            TotalRoutes  = $allRows.Count
            ActiveRoutes = $activeCount
            UpdatedAt    = $Now
        }
    } catch {
        return [pscustomobject]@{
            StopId       = $StopId.Trim()
            Rows         = @()
            HadError     = $true
            TotalRoutes  = 0
            ActiveRoutes = 0
            UpdatedAt    = $Now
        }
    }
}
