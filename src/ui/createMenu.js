/**
 * @description Saját menü létrehozása a böngészőben
 */
function createMenu(){

    const ui = SpreadsheetApp.getUi();

    ui.createMenu("Pénzügyek")
    .addItem("↕️ Sorbarendezés","sortFinances")
    .addItem("⬇️ Ugrás az aljára", "goToBottom")
    .addToUi();
}
