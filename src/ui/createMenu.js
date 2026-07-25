/**
 * @description Saját menü létrehozása a böngészőben
 */
function createMenu(){

    const ui = SpreadsheetApp.getUi();


    ui.createMenu("Pénzügyek")
    .addItem("↕️ Sorbarendezés","sortFinances")
    .addItem("⬇️ Ugrás az aljára", "goToBottom")
    .addToUi();

    ui.createMenu("Bevásárló lista")
    .addItem("Bevásárló lista törlése", "groceryListRemove")
    .addItem("Rossmann lista törlése", "drogStoreListRemove")
    .addToUi()
}

/**
 * @description Élelmiszer bolt lista törlése
 */
    const groceryListRemove = () => shopingListRemove("A3:B610")

/**
 * @description Drogéria bolt lista törlése
 */
    const drogStoreListRemove = () => shopingListRemove("C3:D610")