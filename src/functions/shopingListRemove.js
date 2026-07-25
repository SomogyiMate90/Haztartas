/**
 * @description Bevásárló lista munkalap tartalom törlése
 */
function shopingListRemove(range){

    if(typeof range !== 'string') return;

    try{

        shoppingListSh.getRange(range).clearContent();

    }
    catch(e){
        Logger.log(e.message)
    }


}