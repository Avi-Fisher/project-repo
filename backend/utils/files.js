import { log } from "console"
import fs from "fs"
import papaparse from "papaparse"

export function readCsvFile(){
    const file = fs.readFileSync("./db/agents.csv","utf-8")
    const data =
    papaparse.parse(file,{
        header:true,
        // complete:(results)=>{
        //     console.log("Data from file:",results.data); 
        // }
    })
    
    return data["data"]
}

