const fs=require("fs");
const path=require("path");




    for(let i=1;i<=10;i++){

    fs.writeFile(`data${i}.txt`,"hello nodejs",(err)=>{
    if(err) throw err
   })

}

