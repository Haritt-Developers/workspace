<#
  Haritt Business Insights: Tally helper (Windows PowerShell 5 or later).
  Reads sales vouchers from TallyPrime or Tally.ERP 9 on this computer and saves them as a CSV that Insights reads.
  It only reads from Tally. Nothing is sent anywhere: you add the CSV in Insights, or mail it to your Insights report address.

  Before the first run, in Tally: F1 Help > Settings > Connectivity (TallyPrime) or F12 > Advanced Configuration (ERP 9),
  set "TallyPrime acts as" to Both or Server, and the port to 9000. Keep the company you want open in Tally.

  Run:   powershell -ExecutionPolicy Bypass -File haritt-tally-export.ps1
         powershell -ExecutionPolicy Bypass -File haritt-tally-export.ps1 -Days 7 -Folder "D:\Insights"
  Every day: add it in Task Scheduler with the same command, at a time Tally is usually open.
#>
param(
  [int]$Days = 35,                       # how many days back to read, today included
  [string]$Folder = "$HOME\Documents\Haritt Insights",
  [string]$Server = "http://localhost:9000"
)
$ErrorActionPreference = "Stop"
if ($Days -lt 1 -or $Days -gt 400) { Write-Host "Days must be between 1 and 400."; exit 1 }
if ($Server -notmatch '^http://(localhost|127\.0\.0\.1)(:\d+)?$') { Write-Host "The Tally server must be on this computer (localhost)."; exit 1 }

$to = Get-Date; $from = $to.AddDays(1 - $Days)
$f = $from.ToString("yyyyMMdd"); $t = $to.ToString("yyyyMMdd")
$request = @"
<ENVELOPE><HEADER><VERSION>1</VERSION><TALLYREQUEST>Export</TALLYREQUEST><TYPE>Collection</TYPE><ID>HarittSales</ID></HEADER>
<BODY><DESC><STATICVARIABLES><SVFROMDATE>$f</SVFROMDATE><SVTODATE>$t</SVTODATE><SVEXPORTFORMAT>`$`$SysName:XML</SVEXPORTFORMAT></STATICVARIABLES>
<TDL><TDLMESSAGE><COLLECTION NAME="HarittSales" ISMODIFY="No"><TYPE>Voucher</TYPE>
<FETCH>Date, VoucherNumber, VoucherTypeName, PartyLedgerName, Amount, IsCancelled, AllInventoryEntries.StockItemName, AllInventoryEntries.BilledQty, AllInventoryEntries.Amount</FETCH>
<FILTER>HarittIsSales</FILTER></COLLECTION>
<SYSTEM TYPE="Formulae" NAME="HarittIsSales">`$`$IsSales:`$VoucherTypeName</SYSTEM></TDLMESSAGE></TDL></DESC></BODY></ENVELOPE>
"@

try { $resp = Invoke-WebRequest -Uri $Server -Method Post -Body $request -ContentType "text/xml; charset=utf-8" -UseBasicParsing -TimeoutSec 120 }
catch { Write-Host "Tally did not answer at $Server. Open Tally, open the company, and turn on the connection on port 9000 (see the top of this file)."; exit 2 }

# Tally sometimes sends characters XML does not allow; drop them before reading.
$text = $resp.Content -replace '&#(?:[0-8]|1[0-9]|2[0-9]|3[01]);', '' -replace '[\x00-\x08\x0B\x0C\x0E-\x1F]', ''
try { $xml = [xml]$text } catch { Write-Host "Tally's answer could not be read. Try a shorter range with -Days 7."; exit 3 }

function Num([string]$s) { $m = [regex]::Match(($s -replace ',', ''), '-?\d+(\.\d+)?'); if ($m.Success) { [math]::Abs([double]$m.Value) } else { 0 } }
function Day([string]$s) { if ($s -match '^\d{8}$') { "{0}/{1}/{2}" -f $s.Substring(6,2), $s.Substring(4,2), $s.Substring(0,4) } else { "" } }

$rows = New-Object System.Collections.Generic.List[object]
foreach ($v in $xml.SelectNodes("//VOUCHER")) {
  $date = Day ([string]$v.DATE); if (-not $date) { continue }
  $no = [string]$v.VOUCHERNUMBER; $party = [string]$v.PARTYLEDGERNAME
  $status = if ([string]$v.ISCANCELLED -eq "Yes") { "Cancelled" } else { "Paid" }
  $lines = $v.SelectNodes("ALLINVENTORYENTRIES.LIST")
  if ($lines.Count -eq 0) {
    $rows.Add([pscustomobject]@{ "Bill No" = $no; "Date" = $date; "Item Name" = "Sale"; "Qty" = 1; "Amount" = (Num ([string]$v.AMOUNT)); "Status" = $status; "Party" = $party })
  } else {
    foreach ($l in $lines) {
      $rows.Add([pscustomobject]@{ "Bill No" = $no; "Date" = $date; "Item Name" = [string]$l.STOCKITEMNAME; "Qty" = (Num ([string]$l.BILLEDQTY)); "Amount" = (Num ([string]$l.AMOUNT)); "Status" = $status; "Party" = $party })
    }
  }
}
if ($rows.Count -eq 0) { Write-Host "No sales vouchers between $($from.ToString('d MMM yyyy')) and $($to.ToString('d MMM yyyy'))."; exit 0 }

New-Item -ItemType Directory -Force -Path $Folder | Out-Null
$file = Join-Path $Folder ("tally-sales-{0}-to-{1}.csv" -f $from.ToString("yyyy-MM-dd"), $to.ToString("yyyy-MM-dd"))
$rows | Export-Csv -Path $file -NoTypeInformation -Encoding UTF8
Write-Host "Saved $($rows.Count) lines from Tally to $file"
Write-Host "Add this file in Insights (Add sales report), or mail it to your Insights report address."
