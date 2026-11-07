#!/usr/bin/env bash
# Nainstaluje Chasing Your Tail na Raspberry Pi v síti (z Macu nebo Linuxu přes SSH).
set -euo pipefail
URL=https://raw.githubusercontent.com/milanjager/chasing-tail/main/get.sh

printf '\n\033[1;36m Chasing Your Tail — instalace na Raspberry Pi\033[0m\n\n'
echo " Pi musí být zapnuté, ve stejné síti a mít zapnuté SSH"
echo " (Raspberry Pi Imager → Upravit nastavení → Služby → Povolit SSH)."
echo
read -rp " Adresa Raspberry Pi [raspberrypi.local]: " PI_HOST
PI_HOST=${PI_HOST:-raspberrypi.local}
read -rp " Uživatel na Pi [pi]: " PI_USER
PI_USER=${PI_USER:-pi}
echo
echo " Připojuji se k $PI_USER@$PI_HOST — zadejte heslo k Pi, pokud se zeptá."
echo " Instalace trvá 5–15 minut."
echo
if ssh -t -o StrictHostKeyChecking=accept-new "$PI_USER@$PI_HOST" "curl -fsSL $URL | sudo bash"; then
  DASH="http://$PI_HOST:5000"
  echo
  echo " Otevírám dashboard: $DASH"
  { command -v open >/dev/null && open "$DASH"; } || { command -v xdg-open >/dev/null && xdg-open "$DASH"; } || true
else
  echo
  echo " Instalace se nepovedla. Zkontrolujte adresu, heslo a že Pi má internet."
fi
echo
read -rp " Stiskněte Enter pro zavření okna. " _
