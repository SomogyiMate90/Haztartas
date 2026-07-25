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
    .addItem("Bevásárló list törlése", "groceryListRemove")
    .addToUi()
}

/**
 * @description Élelmiszer bolt lista törlése
 */
    const groceryListRemove = () => shopingListRemove("A3:B610")