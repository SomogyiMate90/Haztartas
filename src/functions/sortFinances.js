
/**
 * @description Pénzügyel munkalap sorba rendezése
 */
function sortFinances(){
  
    const data = financesSH.getDataRange().getValues();

    if(!Array.isArray(data)) return;

    try{

        let emptyRow = [];

        for (let i = 0; i < data[0].length; i++) {
            emptyRow.push("");
        }

        const dataObj = data.reduce((acc,row,index)=>{

            const [crudeDate, item, cost,  proceeds, ...other] = row

            if(index === 0){
                acc.head = row;
                return acc;
            }
            else if(crudeDate === "" ){
                return acc
            }
            else{

                const date = new Date(crudeDate);

                if (isNaN(date.getTime())){
                    alertMsg({title: "Hiba", msg : `Dátum hiba a ${index+1} sorban.\nJavítsd ki a dátumot!`})
                    throw new Error("Hiba")
                }

                const yearMh = `${date.getFullYear()}${String(date.getMonth()+1).padStart(2,"0")}`

                if (!Object.hasOwn(acc, yearMh)) {
                    acc[yearMh] = [];
                }

                    acc[yearMh].push(row)

                return acc;
            }

        },{});

        const dataObjDateKeys = Object.keys(dataObj)
            .filter(key => key !== "head")
            .sort((a,b)=> Number(a)-Number(b));

        const newTable = []

        dataObjDateKeys.forEach(key=>{

            const currentField = dataObj[key];

            if(!Array.isArray(currentField)){
                alertMsg({title:"Hiba", msg : "Hiba a 'currentField' mezőben!"})
                throw new Error("Hiba");
            }

            const sortedField = currentField.sort((r1,r2)=>{

                const date1 = r1[0];
                const date2 = r2[0];

                const type1 = r1[3];
                const type2 = r2[3];

                if(type1 === "Bevétel" && type2 !== "Bevétel"){
                    return -1;
                }
                else if(type1 !== "Bevétel" && type2 === "Bevétel"){
                    return 1;
                }
                else{
                    return new Date(date1) - new Date(date2)
                }


            })

            newTable.push(...sortedField);
            newTable.push(emptyRow);

        })

        if(newTable.length < 1) return;

        newTable.unshift(dataObj.head)

        financesSH.clearContents();

        const dataRows = financesSH.getMaxRows();

        Logger.log(dataRows)

        // Chekboxok beállítása
        financesSH
            .getRange(2, 4, dataRows, 1)
            .insertCheckboxes("Bevétel", "Kiadás");

        financesSH
            .getRange(2, 5, dataRows, 1)
            .insertCheckboxes()
            .insertCheckboxes("FIX", "HAMIS");

        financesSH.getRange(1,1,newTable.length,newTable[0].length).setValues(newTable);

        const choose =  alertMsg({ title :"Kérem válasszon!",msg:"Szeretné a régi hónapokat elrejteni?", btnTypes:  "YES-NO"})

        const startRow = 2;
        let endRow = 2;

        if(!choose){
            financesSH.showRows(startRow,dataRows-1)
            return;
        } 

        if(choose){

            financesSH.showRows(2, financesSH.getMaxRows()-1);

            const now = new Date();
            const actualMonth = new Date(
                now.getFullYear(),
                now.getMonth(),
                1
            );

            for (const row of newTable) {

                if (!row[0]){
                    endRow++;
                    continue;
                } 

                const datum = new Date(row[0]);

                if (isNaN(datum.getTime())) {
                    endRow++;
                    continue;
                }

                if (datum < actualMonth) {
                    endRow++;
                } else {
                    break;
                }
            }

            financesSH.hideRows(startRow, endRow - startRow - 1);
        }

    }
    catch(e){
          Logger.log(e.message);
          throw e;
    }
    finally{

        showCat();


    }

}
