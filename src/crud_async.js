const fs = require("fs")
// callback based method 
//create a File

fs.writeFile("notes.txt" , "ECE-A" , (err) => {
    console.log("Data sucessfully written in the fole notes.txt")
})

fs.writeFile("notes.txt" , "utf8s" , (err, data) => {
    if(err) {
        console.log("err");
        return
    }
    console.log(data);
})
fs.appendFile ()

const updataData = "hello ECE-A";
fs.appendFile("notes.txt" , updateData, (err) => {
    if(err) {
        console.log("err");
        return
    }
    console.log("file updated sucessfully");
})
