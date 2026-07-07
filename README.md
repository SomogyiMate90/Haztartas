# Google Sheets Apps Script projekt

Ez a projekt egy egyedi Google Sheets alkalmazás, amely a Google Apps Script környezetben fut.
A fejlesztés Visual Studio Code használatával történik, a forráskód pedig a `clasp` (Command Line Apps Script Projects) segítségével kerül szinkronizálásra a Google Apps Script felhő alapú környezetébe.

## Szükséges környezet

A projekt használatához szükséges:

* Google-fiók
* Saját Google Táblázat (Google Sheets)
* Engedélyezett Google Apps Script hozzáférés
* Node.js
* Visual Studio Code
* `clasp` parancssori eszköz

## Telepítés

A projekt klónozása után telepítsd a szükséges Node csomagokat:

```bash
npm install
```

A Clasp telepítése globálisan:

```bash
npm install -g @google/clasp
```

Jelentkezz be a Google fiókoddal:

```bash
clasp login
```

## Konfiguráció

A projekt működéséhez szükséges egy egyedi konfigurációs fájl.

A `config.example.js` fájlt másold le:

```bash
config.example.js → config.js
```

Ezután töltsd ki a saját Google Sheets és Apps Script azonosítóiddal.

A `config.js` fájl környezeti beállításokat tartalmaz, ezért nem része a verziókezelésnek.

Példa:

```javascript
export const CONFIG = {
    spreadsheetId: "SAJÁT_TÁBLÁZAT_ID",
    sheetId: "SAJÁT_MUNKALAP_ID"
};
```

## Feltöltés Google Apps Scriptbe

A módosított forráskód feltöltése:

```bash
clasp push
```

A jelenlegi állapot ellenőrzése:

```bash
clasp status
```

A feltöltés előzetes ellenőrzése:

```bash
clasp push --dry-run
```

## Projekt struktúra

```
.
├── src
│   ├── config
│   │   ├── config.js
│   │   └── config.example.js
│   │
│   ├── functions
│   │   └── ...
│   │
│   └── appsscript.json
│
├── .clasp.json
├── .claspignore
├── .gitignore
├── package.json
└── README.md
```

## Fontos

A projekt egy adott Google Táblázathoz és Google Apps Script projekthez kapcsolódik.

A következő adatok egyediek:

* Script ID
* Spreadsheet ID
* Munkalap azonosítók

Ezeket nem tartalmazza a publikus forráskód.

A projekt célja a Google Sheets funkcionalitásának bővítése egyedi automatizációkkal, menükkel és üzleti logikával, miközben a fejlesztés modern fejlesztői környezetben (Visual Studio Code + Git + Clasp) történik.


## Cél és használat

Ez a projekt magáncélú használatra készült, egy egyedi Google Sheets alapú alkalmazás részeként.

A célja a saját Google Táblázatok kezelésének és automatizálásának támogatása Google Apps Script segítségével. A fejlesztés Visual Studio Code környezetben történik, majd a forráskód a `clasp` eszköz használatával kerül szinkronizálásra a Google Apps Script felhő alapú környezetébe.

A projekt nem általános célú alkalmazásként készült, hanem egy konkrét saját Google Táblázathoz kapcsolódó egyedi megoldásként működik.
