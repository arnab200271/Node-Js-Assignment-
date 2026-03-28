require('dotenv').config()
const express = require('express')
const Databaseconnection = require('./app/config/dbconect')
const cors  = require('cors')
const app = express()
//database conection
Databaseconnection()

//json
app.use(express.json())
app.use(cors())
//router
const authRouter = require('./app/router/Authrouter')
const  empcreate = require('./app/router/adminRoute')
const  emprouter = require('./app/router/employeeRouter')
app.use('/api/v1',authRouter)
app.use('/api/v1',empcreate)
app.use('/api/v1',emprouter)
// const bcrypt = require("bcryptjs");

// async function run() {
//   const hash = await bcrypt.hash("admin@123", 10);
//   console.log(hash);
// }

// run();
//create server
const PORT = 9955
app.listen(PORT,()=>{
    console.log('server running on',PORT)
})