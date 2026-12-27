$ErrorActionPreference = 'Stop'
try {
  $principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
  if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw '請在「首次設定_系統與防火牆.bat」上按右鍵，選「以系統管理員身分執行」。'
  }
  $addresses = @(Get-NetIPAddress -AddressFamily IPv4 | Where-Object {
    $_.AddressState -eq 'Preferred' -and $_.IPAddress -notlike '127.*'
  })
  if ($addresses.Count -eq 0) { throw '未找到拍攝網卡，請先連接 Wi-Fi。' }
  for ($i = 0; $i -lt $addresses.Count; $i++) {
    Write-Host ('{0}. {1}   {2}' -f ($i+1),$addresses[$i].InterfaceAlias,$addresses[$i].IPAddress)
  }
  $choice = Read-Host '輸入主控台所選拍攝網卡的編號'
  if ($choice -notmatch '^[0-9]+$' -or [int]$choice -lt 1 -or [int]$choice -gt $addresses.Count) { throw '網卡編號無效。' }
  $ip = $addresses[[int]$choice - 1].IPAddress
  $rule = 'OfficePhotoBooth-StaffCamera'
  if (Get-NetFirewallRule -Name $rule -ErrorAction SilentlyContinue) {
    Set-NetFirewallRule -Name $rule -Enabled True -LocalAddress $ip -RemoteAddress LocalSubnet -LocalPort 8080,8443 -Protocol TCP -Action Allow | Out-Null
  } else {
    New-NetFirewallRule -Name $rule -DisplayName 'Office Photo Booth - staff camera' -Direction Inbound -Action Allow -Protocol TCP -LocalPort 8080,8443 -LocalAddress $ip -RemoteAddress LocalSubnet | Out-Null
  }
  Write-Host ('已允許同一子網經 ' + $ip + ' 連接 8080 下載憑證及 8443 拍攝。')
} catch { Write-Host $_.Exception.Message; exit 1 }
