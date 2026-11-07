#!/usr/bin/env bash
# Instalace / aktualizace jedním příkazem na Raspberry Pi:
#   curl -fsSL https://raw.githubusercontent.com/milanjager/chasing-tail/main/get.sh | sudo bash
# Jiná větev:  ... | sudo CT_BRANCH=nazev-vetve bash
set -euo pipefail

REPO="${CT_REPO:-https://github.com/milanjager/chasing-tail.git}"
BRANCH="${CT_BRANCH:-main}"
SRC=/usr/local/src/chasing-tail

if [[ $EUID -ne 0 ]]; then
  echo "Spusťte přes sudo:  curl -fsSL …/get.sh | sudo bash" >&2
  exit 1
fi

echo "==> Stahuji Chasing Your Tail ($BRANCH)"
if ! command -v git >/dev/null; then
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq git
fi

if [[ -d "$SRC/.git" ]]; then
  git -C "$SRC" fetch --depth 1 origin "$BRANCH"
  git -C "$SRC" checkout -q -B "$BRANCH" FETCH_HEAD
else
  rm -rf "$SRC"
  git clone --depth 1 --branch "$BRANCH" "$REPO" "$SRC"
fi

cd "$SRC"
exec ./install.sh
