# Nainstaluje Chasing Your Tail na Raspberry Pi v síti (z Windows přes SSH).
$Url = "https://raw.githubusercontent.com/milanjager/chasing-tail/main/get.sh"

Write-Host ""
Write-Host " Chasing Your Tail - instalace na Raspberry Pi" -ForegroundColor Cyan
Write-Host ""
Write-Host " Pi musí být zapnuté, ve stejné síti a mít zapnuté SSH"
Write-Host " (Raspberry Pi Imager -> Upravit nastavení -> Služby -> Povolit SSH)."
Write-Host ""

if (-not (Get-Command ssh -ErrorAction SilentlyContinue)) {
    Write-Host " Chybí SSH klient. Zapněte ho: Nastavení -> Systém -> Volitelné funkce -> Klient OpenSSH." -ForegroundColor Red
    Read-Host " Stiskněte Enter pro zavření okna"
    exit 1
}

$PiHost = Read-Host " Adresa Raspberry Pi [raspberrypi.local]"
if (-not $PiHost) { $PiHost = "raspberrypi.local" }
$PiUser = Read-Host " Uživatel na Pi [pi]"
if (-not $PiUser) { $PiUser = "pi" }

Write-Host ""
Write-Host " Připojuji se k $PiUser@$PiHost - zadejte heslo k Pi, pokud se zeptá."
Write-Host " Instalace trvá 5-15 minut."
Write-Host ""
ssh -t -o StrictHostKeyChecking=accept-new "$PiUser@$PiHost" "curl -fsSL $Url | sudo bash"

if ($LASTEXITCODE -eq 0) {
    $Dash = "http://${PiHost}:5000"
    Write-Host ""
    Write-Host " Otevírám dashboard: $Dash" -ForegroundColor Green
    Start-Process $Dash
} else {
    Write-Host ""
    Write-Host " Instalace se nepovedla. Zkontrolujte adresu, heslo a že Pi má internet." -ForegroundColor Red
}
Write-Host ""
Read-Host " Stiskněte Enter pro zavření okna"
