param(
  [Parameter(Mandatory=$true)][string]$ImagePath,
  [Parameter(Mandatory=$true)][string]$PrinterName,
  [ValidateSet('landscape','portrait')][string]$Orientation = 'landscape'
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Import-Module PrintManagement -ErrorAction Stop
$printer = Get-Printer -Name $PrinterName -ErrorAction Stop
if ($printer.PrinterStatus -match 'Offline|Error|PaperOut|NotAvailable|UserIntervention') { throw 'Printer requires attention.' }
if (@(Get-PrintJob -PrinterName $PrinterName -ErrorAction Stop).Count -gt 0) { throw 'Printer queue must be empty before submission.' }
$document = New-Object System.Drawing.Printing.PrintDocument
$image = $null
$handler = $null
try {
  $document.PrinterSettings.PrinterName = $PrinterName
  if (-not $document.PrinterSettings.IsValid) { throw 'Invalid printer.' }
  $document.PrintController = New-Object System.Drawing.Printing.StandardPrintController
  $document.DocumentName = 'Office Photo Booth'
  $document.PrinterSettings.Copies = 1
  # Use only an actual driver-advertised postcard size; never silently print to A4.
  $paper = @($document.PrinterSettings.PaperSizes | Where-Object {
    (($_.Width -ge 390 -and $_.Width -le 410) -and ($_.Height -ge 580 -and $_.Height -le 610)) -or
    (($_.Height -ge 390 -and $_.Height -le 410) -and ($_.Width -ge 580 -and $_.Width -le 610))
  } | Sort-Object @{Expression={ if ($_.PaperName -match 'Postcard|4.*6') { 0 } else { 1 } }})
  if ($paper.Count -eq 0) { throw 'No 4x6/Postcard paper size found. Configure the Canon driver first.' }
  $document.DefaultPageSettings.PaperSize = $paper[0]
  $paperIsLandscape = $paper[0].Width -gt $paper[0].Height
  $document.DefaultPageSettings.Landscape = (($Orientation -eq 'landscape') -ne $paperIsLandscape)
  $document.DefaultPageSettings.Margins = New-Object System.Drawing.Printing.Margins(0,0,0,0)
  $document.OriginAtMargins = $false
  $image = [System.Drawing.Image]::FromFile($ImagePath)
  $handler = [System.Drawing.Printing.PrintPageEventHandler]{
    param($sender, $page)
    $page.Graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $page.Graphics.TranslateTransform(-$page.PageSettings.HardMarginX, -$page.PageSettings.HardMarginY)
    $page.Graphics.DrawImage($image, $page.PageBounds)
    $page.HasMorePages = $false
  }
  $document.add_PrintPage($handler)
  $clock = [Diagnostics.Stopwatch]::StartNew()
  $document.Print()
  # Print() means spool submission, not physical completion. Do not feed the next
  # photo until the spool queue is empty AND the CP1300 minimum cycle has elapsed.
  # Cooling, paper-out or unknown spool state holds the application queue.
  do {
    Start-Sleep -Seconds 2
    $printer = Get-Printer -Name $PrinterName -ErrorAction Stop
    $jobs = @(Get-PrintJob -PrinterName $PrinterName -ErrorAction Stop)
    if ($printer.PrinterStatus -match 'Offline|Error|PaperOut|NotAvailable|UserIntervention' -or
        @($jobs | Where-Object { $_.JobStatus -match 'Error|Offline|PaperOut|Blocked|UserIntervention' }).Count -gt 0) {
      throw 'Printer or spool job requires attention. Check output before retrying.'
    }
    if ($clock.Elapsed.TotalSeconds -gt 180) { throw 'Printer completion timed out. Do not retry without checking output.' }
  } while ($jobs.Count -gt 0 -or $clock.Elapsed.TotalSeconds -lt 50)
} finally {
  if ($handler) { $document.remove_PrintPage($handler) }
  $document.Dispose()
  if ($image) { $image.Dispose() }
}
