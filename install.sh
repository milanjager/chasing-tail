#!/usr/bin/env bash
# Instalace (i aktualizace) Chasing Your Tail na Raspberry Pi OS (64-bit).
# Spuštění ze složky projektu:  sudo ./install.sh
# Nebo bez stahování:           curl -fsSL https://raw.githubusercontent.com/milanjager/chasing-tail/main/get.sh | sudo bash
set -euo pipefail

APP_DIR=/opt/chasing-tail
DATA_DIR=/var/lib/chasing-tail
LOG_DIR=/var/log/chasing-tail
ENV_FILE=/etc/default/chasing-tail
SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ $EUID -ne 0 ]]; then
  echo "Spusťte přes sudo:  sudo ./install.sh" >&2
  exit 1
fi

step() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }
ok()   { printf '    \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '    \033[33m!\033[0m %s\n' "$*"; }

FIRST_INSTALL=1
[[ -f "$APP_DIR/config.local.yaml" ]] && FIRST_INSTALL=0

step "Systémové balíčky"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq rsync python3-venv python3-dev iw wireless-tools bluez \
  gpsd gpsd-clients libpcap0.8 avahi-daemon >/dev/null
ok "nainstalováno"

step "Kopírování aplikace do $APP_DIR"
mkdir -p "$APP_DIR" "$DATA_DIR" "$LOG_DIR"
rsync -a --delete \
  --exclude '.git' --exclude '__pycache__' --exclude 'venv' --exclude 'config.local.yaml' \
  "$SRC_DIR/" "$APP_DIR/"
chmod +x "$APP_DIR/scripts/"*.sh
ok "hotovo"

step "Python prostředí"
[[ -x "$APP_DIR/venv/bin/python" ]] || python3 -m venv "$APP_DIR/venv"
"$APP_DIR/venv/bin/pip" install -q --upgrade pip
"$APP_DIR/venv/bin/pip" install -q -r "$APP_DIR/requirements.txt"
ok "závislosti nainstalovány"

step "Wi-Fi adaptér pro skenování"
# wlan0 je vestavěná Wi-Fi (připojení k síti); skenuje se přes druhý, USB adaptér.
WIFI_IFACE=""
for dev in /sys/class/net/wlan*; do
  [[ -e "$dev" ]] || continue
  name=$(basename "$dev")
  [[ "$name" == "wlan0" ]] && continue
  phy=$(cat "$dev/phy80211/name" 2>/dev/null || true)
  if [[ -n "$phy" ]] && iw phy "$phy" info 2>/dev/null | grep -q '\* monitor'; then
    WIFI_IFACE="$name"
    break
  fi
done
if [[ -n "$WIFI_IFACE" ]]; then
  ok "nalezen $WIFI_IFACE s podporou monitor mode"
  DAEMON_ARGS=""
else
  WIFI_IFACE=wlan1
  DAEMON_ARGS="--no-wifi"
  warn "USB Wi-Fi adaptér s monitor mode nenalezen — zatím poběží jen Bluetooth + GPS."
  warn "Po připojení adaptéru (např. ALFA) spusťte instalaci znovu."
fi
cat > "$ENV_FILE" <<EOF
# Generováno install.sh — při další instalaci se přepíše.
CT_WIFI_IFACE=$WIFI_IFACE
CT_DAEMON_ARGS=$DAEMON_ARGS
EOF

PASS=""
if [[ $FIRST_INSTALL -eq 1 ]]; then
  step "Konfigurace"
  PASS=$(head -c 12 /dev/urandom | base64 | tr -d '/+=')
  cat > "$APP_DIR/config.local.yaml" <<EOF
# Lokální nastavení – přepisuje config.yaml
wifi:
  interface: $WIFI_IFACE
gps:
  device: gpsd
web:
  password: "$PASS"
EOF
  chmod 600 "$APP_DIR/config.local.yaml"
  ok "heslo k dashboardu vygenerováno"
elif grep -qE '^\s*interface:' "$APP_DIR/config.local.yaml"; then
  sed -i -E "s|^(\s*interface:).*|\1 $WIFI_IFACE|" "$APP_DIR/config.local.yaml"
fi

step "GPS (gpsd)"
GPS_DEV=$(ls /dev/ttyACM0 /dev/ttyUSB0 2>/dev/null | head -n1 || true)
if [[ -n "$GPS_DEV" ]]; then
  sed -i "s|^DEVICES=.*|DEVICES=\"$GPS_DEV\"|; s|^GPSD_OPTIONS=.*|GPSD_OPTIONS=\"-n\"|" /etc/default/gpsd
  systemctl enable --now gpsd >/dev/null 2>&1
  ok "GPS nalezeno na $GPS_DEV"
else
  warn "GPS modul nenalezen — připojte ho a spusťte instalaci znovu."
fi

step "Bluetooth"
systemctl enable --now bluetooth >/dev/null 2>&1 && ok "zapnuto"

step "Služby"
cp "$APP_DIR/systemd/"*.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable chasing-tail.service chasing-tail-web.service >/dev/null 2>&1
systemctl restart chasing-tail.service chasing-tail-web.service
sleep 3
for svc in chasing-tail chasing-tail-web; do
  if systemctl is-active --quiet "$svc"; then ok "$svc běží"; else warn "$svc neběží — journalctl -u $svc -n 30"; fi
done

HOST=$(hostname)
IP=$(hostname -I | awk '{print $1}')
printf '\n\033[1;32m Hotovo!\033[0m\n\n'
echo "  Dashboard:   http://$HOST.local:5000   (nebo http://$IP:5000)"
echo "  Uživatel:    admin"
if [[ -n "$PASS" ]]; then
  echo "  Heslo:       $PASS"
else
  echo "  Heslo:       beze změny (viz $APP_DIR/config.local.yaml)"
fi
echo
echo "  Aktualizace: curl -fsSL https://raw.githubusercontent.com/milanjager/chasing-tail/main/get.sh | sudo bash"
echo "  Odinstalace: sudo $APP_DIR/uninstall.sh"
echo "  Log:         journalctl -u chasing-tail -f"
