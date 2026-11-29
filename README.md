# Smart Lighting – IoT Dashboard

**Autor:** Oleksandr Ordatii

## Opis projektu

Projekt predstavuje webové rozhranie na monitorovanie a riadenie inteligentného osvetlenia pomocou ESP8266. Umožňuje ovládať dve svetlá, regulovať jas a sledovať hodnoty senzorov. Zariadenie je simulované softvérovo bez potreby fyzickej vývojovej dosky.

## Implementované funkcie

- Monitorovanie osvetlenosti, teploty a príkonu.
- Ovládanie hlavného a doplnkového osvetlenia.
- Regulácia jasu v rozsahu 0 – 100 %.
- Automatická simulácia hodnôt senzorov.
- Dynamická aktualizácia údajov.
- Zobrazenie stavu zariadenia vo formáte JSON.
- Validácia vstupných hodnôt.
- Responzívny dizajn.

## Použité technológie

HTML, CSS, JavaScript, JSON, Node.js, Git, GitHub, GNU Make, GitHub Actions a Visual Studio Code.

## Štruktúra projektu

```text
smart-lighting-iot/
├── .github/
│   └── workflows/
│       └── ci.yml
├── data/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── device.js
├── docs/
│   └── dashboard.png
├── tests/
│   └── device.test.js
├── .gitignore
├── Makefile
├── package.json
├── README.md
└── server.js
```

## Inštalácia potrebných nástrojov

- Git: https://git-scm.com/
- Node.js 24 LTS: https://nodejs.org/
- Visual Studio Code: https://code.visualstudio.com/
- GNU Make:

```powershell
winget install --id GnuWin32.Make -e
```

V prípade potreby je nutné pridať GNU Make do premennej PATH. Odporúča sa používať cestu k projektu bez diakritiky a cyriliky.

## Lokálne spustenie

```bash
git clone https://github.com/Amixin/smart-lighting-iot.git
cd smart-lighting-iot
make run
```

Webové rozhranie je dostupné na adrese:
http://127.0.0.1:8080

Server sa zastaví pomocou Ctrl + C.

## Príkazy Makefile

| Príkaz | Funkcia |
|---|---|
| make help | Zobrazenie dostupných príkazov |
| make run | Spustenie webového servera |
| make check | Kontrola syntaxe |
| make test | Spustenie automatizovaných testov |
| make build | Príprava súborov do dist/ |
| make clean | Odstránenie adresára dist/ |

## Automatizované testovanie

Projekt obsahuje 10 automatizovaných testov vytvorených pomocou Node.js. Testy overujú ovládanie osvetlenia, reguláciu jasu, simuláciu senzorov, spracovanie JSON a neplatné vstupné hodnoty.

Všetkých 10 testov bolo úspešne vykonaných.

## Kontinuálna integrácia (CI)

GitHub Actions automaticky spúšťa CI proces pri udalostiach push a pull_request. Proces vykonáva príkazy make check, make test a make build. Pri zlyhaní niektorého z príkazov sa CI proces ukončí neúspešne.

Konfigurácia je uložená v súbore `.github/workflows/ci.yml`.

## Snímka webového rozhrania

![Smart Lighting Dashboard](docs/dashboard.png)

## Budúce prepojenie s ESP8266

Súbory z adresára data/ bude možné nahrať pomocou PlatformIO do súborového systému LittleFS. ESP8266 bude fungovať ako webový server a poskytovať reálne údaje zo senzorov. Osvetlenie bude ovládané pomocou digitálnych výstupov a PWM signálu. Komunikácia bude prebiehať prostredníctvom HTTP požiadaviek a formátu JSON.
