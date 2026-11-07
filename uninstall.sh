#!/usr/bin/env bash
# Odinstalace Chasing Your Tail. Data (databáze záznamů) smaže jen s --vse.
set -euo pipefail

if [[ $EUID -ne 0 ]]; then
  echo "Spusťte přes sudo." >&2
  exit 1
fi

systemctl disable --now chasing-tail.service chasing-tail-web.service 2>/dev/null || true
rm -f /etc/systemd/system/chasing-tail.service /etc/systemd/system/chasing-tail-web.service /etc/default/chasing-tail
systemctl daemon-reload
rm -rf /opt/chasing-tail /usr/local/src/chasing-tail

if [[ "${1:-}" == "--vse" ]]; then
  rm -rf /var/lib/chasing-tail /var/log/chasing-tail
  echo "Odinstalováno včetně dat."
else
  echo "Odinstalováno. Záznamy zůstaly v /var/lib/chasing-tail (smažete: sudo ./uninstall.sh --vse)."
fi
