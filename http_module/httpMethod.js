
 import http from 'http'
// const http = require("http")
// const home=fs.readFileSync("config.json","utf8")
// const server = http.createServer((req, res) => {
//         console.log("server is running on http://127.0.0.1:3000")
//         res.statusCode=200;
//         res.setHeader('Content-Type','text/html')
//         res.writeHead(200,{'Content-Type':'text/html'})
//         res.end("hello from server")
//         console.log(req.url)
//     });
//     fs.readFileSync("config.json", "utf-8",(err,data)=>{
//         if(err){
//             res.writehead(200,{

//             })
//             console.log(err);
//             return;
//         }
//         console.log(req.url)
//     })
//     server.listen(3000,"127.0.0.1",()=>{
//         console.log("server is running on http://127.0.0.1:3000")
//     });
import http from 'http'
import fs from 'fs'
