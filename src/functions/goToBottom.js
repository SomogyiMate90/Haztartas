/**
 * @description Aljára görget
 */
function goToBottom(){

    const spreadSheet = SpreadsheetApp.getActive();
    const financesSH_Alt = spreadSheet.getSheetById(1510516779);

    financesSH_Alt.setActiveRange(
        financesSH_Alt.getRange(financesSH_Alt.getLastRow(), 1)
    );
}