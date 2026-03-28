require('dotenv').config()
const moongose = require('mongoose')
const MONGO_URL = process.env.MONGODB_URL
const Databaseconection = async()=>{
    try{
        const conect = await moongose.connect(MONGO_URL)
        if(conect){
            console.log("Database conection successully")
        }else{
            console.log("database not connected")
        }
    }catch(error){
        console.log(error)
    }
}
module.exports = Databaseconection