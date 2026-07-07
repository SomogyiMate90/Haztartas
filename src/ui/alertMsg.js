/**
 * @param {Object} objMsg
 * @param {string} objMsg.title - Az ablak címe
 * @param {string} objMsg.msg - Az üzenet szövege
 * @param {string} objMsg.btnTypes - Gombtipusok pl.: "YES-NO"
 */
function alertMsg(objMsg){

    const {title = "Nincs cím", msg, btnTypes } = objMsg

    if(typeof msg !== 'string') return;


    const ui = SpreadsheetApp.getUi();

    if(!btnTypes){
        ui.alert(title,msg,  ui.ButtonSet.OK)
    }
    else if(btnTypes === "YES-NO"){
      const resp = ui.alert(title,msg,  ui.ButtonSet.YES_NO)

       if(resp === ui.Button.YES) return true;
       if(resp === ui.Button.NO) return false;
      
    }





}