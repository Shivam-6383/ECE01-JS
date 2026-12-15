const fs = required("fs")
fs.writeFilSync("notes.txt", "hello node.js")

const data = fs.readFileSync("notes.txt")
console.log(' read data: $(data)')

fs.appendFileSync("notes.txt" , "ECE-A")
fs.rmSync("notes.txt")