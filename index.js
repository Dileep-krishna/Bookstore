// 1. import express
const express = require("express")

// 5. import cors
const cors = require("cors")

// 7. import dotenv
require("dotenv").config() //Loads .env file contents into process.env by default

// 8 . import routes
const router = require("./router")

// 10. import connection file
require("./db/connection")

// 2. create server
const bookStoreServer = express()

// 6. Tell server to use cors
bookStoreServer.use(cors())

// 6.1 Parse Request  (middleware)
bookStoreServer.use(express.json())

// 9. tell server to use router
bookStoreServer.use(router)

// to make images visible using static
bookStoreServer.use("/imgUploads",express.static("./imgUploads"))


// 3. create port
const PORT = 3000


// 4. Tell Server to Listen
bookStoreServer.listen(PORT,()=>{
    console.log(`Server started at ${PORT}`);
    
})


// get request for browser
bookStoreServer.get("/",(req,res)=>{
    res.status(200).send("Data is sended to browser")
})
// // post
// bookStoreServer.post("/",(req,res)=>{
//     res.status(200).send("post request sended")
// })