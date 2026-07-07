/*********************  Leírás ***********************\
Az alábbi konfigurációs fájlok szükségesek ahhoz, hogy az alkalmazás megfelelően működjön.
/**************************************************************************\


src/config mappa tartalma

/**
 * @description Táblázat és munkalapok felsorolása
 */


const ss = SpreadsheetApp.openById("Table-ID");

/** * Pénzügyek munkalap 
 * @type {GoogleAppsScript.Spreadsheet.Sheet} 
 */
const financesSH = ss.getSheetById(123) // Táblázat azonosító



/**************************************************************************\


 .clasp.jsons tartalma (root mappa)


{
  "scriptId": "AppsScripId...",
  "rootDir": "src",
  "scriptExtensions": [
    ".js",
    ".gs"
  ],
  "htmlExtensions": [
    ".html"
  ],
  "jsonExtensions": [
    ".json"
  ],
  "filePushOrder": [],
  "skipSubdirectories": false
}
