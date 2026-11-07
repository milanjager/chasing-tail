# Chasing Your Tail – detektor sledování na Raspberry Pi

Pasivně poslouchá Wi-Fi a Bluetooth zařízení v okolí, zaznamenává je s GPS
polohou a upozorní vás, když vás některé následuje přes více míst. Telefon a
hodinky jedné osoby spojí do jedné „osoby“, takže přijde jedno upozornění, ne dvě.

Inspirováno videem Davida Bombala *How to Track the People Tracking YOU* a
open-source nástrojem Chasing Your Tail.

```
 Wi-Fi (ALFA, monitor mode) ─┐
 Bluetooth LE ───────────────┼─► SQLite ─► analýza (skóre + seskupení) ─► upozornění
 GPS (gpsd) ─────────────────┘                     │                       (ntfy, desktop, log)
                                                   └─► webový dashboard s mapou
```

## Vyzkoušení bez hardwaru

Na libovolném počítači s Pythonem 3.10+:

```bash
pip install pyyaml flask pytest
```

```bash
python -m demo.demo
```

```bash
python -m demo.demo_web
```

Druhý příkaz spustí dashboard na http://localhost:5000 se simulací:
10 minut doma (pak se okolí odruší), potom dvouhodinová procházka Prahou
se 150 kolemjdoucími, sousedem v kavárně, sledující osobou s telefonem a
hodinkami a skrytým BLE trackerem. `python -m demo.demo --bez-odruseni`
ukáže, že bez odrušení vypadají jako „sledující“ hlavně vaše vlastní zařízení.

```bash
python -m pytest -q
```

## Instalace na Raspberry Pi

![Dashboard](docs/img/dashboard.png)

### 1. Připravte SD kartu (5 minut)

V [Raspberry Pi Imageru](https://www.raspberrypi.com/software/) zvolte
**Raspberry Pi OS (64-bit)** a v *Upravit nastavení* vyplňte:

- název počítače, např. `raspberrypi` (dashboard pak najdete na `raspberrypi.local`),
- uživatele a heslo,
- vaši Wi-Fi síť,
- na kartě *Služby* **Povolit SSH**.

Kartu vložte do Pi, připojte ALFA adaptér a GPS
(viz [docs/HARDWARE.md](docs/HARDWARE.md)) a Pi zapněte.

### 2. Nainstalujte — vyberte jednu z možností

**A) Dvojklikem z počítače.** Stáhněte projekt (*Code → Download ZIP*),
rozbalte ho a ve složce `instalace/` spusťte:

| Systém | Soubor |
|---|---|
| Windows | `Windows - nainstalovat na Raspberry.bat` |
| macOS / Linux | `Mac a Linux - nainstalovat na Raspberry.command` |

Instalátor se zeptá na adresu Pi a uživatele, připojí se přes SSH
(zadáte heslo k Pi), vše nainstaluje a na konci otevře dashboard.

**B) Jedním příkazem přímo na Pi** (přes SSH nebo terminál na Pi):

```bash
curl -fsSL https://raw.githubusercontent.com/milanjager/chasing-tail/main/get.sh | sudo bash
```

**C) Ručně** ze stažené složky projektu: `sudo ./install.sh`

Instalace trvá 5–15 minut. Najde USB Wi-Fi adaptér s monitor mode
(bez něj zatím běží jen Bluetooth + GPS), nastaví GPS, vygeneruje heslo
k dashboardu a spustí dvě služby: `chasing-tail` (skener)
a `chasing-tail-web` (dashboard). Stejný příkaz slouží i k **aktualizaci**,
heslo a nasbíraná data zůstanou. Odinstalace: `sudo /opt/chasing-tail/uninstall.sh`.

### 3. Používání

1. Otevřete `http://raspberrypi.local:5000` (nebo IP adresu, kterou instalace vypíše)
   a přihlaste se jako `admin` s heslem z instalace.
2. **Odrušte okolí.** Nechte Pi pár minut běžet doma v klidu a v dashboardu
   klikněte na *Ignorovat vše současné*. Váš telefon a hodinky, router,
   televize i zařízení sousedů se tím přestanou vyhodnocovat, podobně jako
   při hledání štěnic. Jednotlivá zařízení můžete ignorovat i tlačítkem
   *Ignorovat* u osoby a vrátit je v *Seznamu ignorovaných*.
3. Volitelně doplňte do `/opt/chasing-tail/config.local.yaml` hodnotu
   `alerts.ntfy_topic` pro upozornění na telefon (aplikace ntfy, odběr stejného tématu).

## Struktura

| Cesta | Obsah |
|---|---|
| `daemon/` | skenery Wi-Fi/BT, GPS, databáze, analýza, upozornění, hlavní smyčka |
| `web/` | Flask dashboard (osoby, mapa, upozornění) |
| `demo/` | generátor simulovaných dat a ukázky |
| `tests/` | testy (pytest) |
| `install.sh`, `get.sh`, `uninstall.sh`, `instalace/`, `systemd/`, `scripts/` | instalace a nasazení na Pi |
| `docs/` | [hardware](docs/HARDWARE.md), [algoritmus](docs/ALGORITMUS.md), [právní poznámky](docs/PRAVNI.md), [projektová dokumentace (Word)](docs/Projektova_dokumentace.docx), [prezentace (PowerPoint)](docs/Prezentace.pptx) |

## Užitečné příkazy na Pi

```bash
journalctl -u chasing-tail -f
```

```bash
sudo systemctl restart chasing-tail
```

```bash
cgps -s
```

(`cgps` ukazuje, jestli má GPS zaměření.)

## Omezení

Moderní telefony randomizují MAC adresy. Doma vypadá každé zařízení v okolí
jako „pořád přítomné“. Ve veřejné dopravě se mohou objevit falešné poplachy.
Podrobnosti najdete v [docs/ALGORITMUS.md](docs/ALGORITMUS.md#5-omezení).
Nástroj slouží k ochraně vlastního soukromí, ne ke sledování jiných, viz
[docs/PRAVNI.md](docs/PRAVNI.md).
