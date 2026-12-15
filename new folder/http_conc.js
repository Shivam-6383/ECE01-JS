const http = require("http")

 const server = http.createServer((req, res) => {
    if ( req.method === "GET" && req.url === "/") {
        res.end("GET Request") 
    }
    else if ( req.method === "POST" && req.url === "/"){
        res.end("post request")
    }
    else if ( req.method === "POST" &&  req.url === "/users") {
        res.end ("PATHC Request")
    }
 })

 server.listen( 3000 , (res) => {
    console.log("server is tuning on port : 3000")
 })
