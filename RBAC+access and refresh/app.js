require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const checkuser = require("./app/middleware/optonalmiddlware")
const Databaseconnection = require("./app/config/mongoDb");
const createadmin = require('./app/utils/adminsender')
const app = express();
Databaseconnection();
// Admin create
createadmin()

const ejs = require('ejs')
const session = require('express-session')
const cookieparser = require('cookie-parser')
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
 app.set('view engine','ejs')
 app.set('views','views')
//set seassion 
app.use(session({
  secret: 'keyboardcat',
   resave:false,
   saveUninitialized:false,
   cookie:{
    maxAge: 1000 * 60 * 60 * 24 
   }
}))
app.use(cookieparser())
app.use(checkuser)
app.use(express.static(path.join(__dirname,"public")));
//Router
app.use(require('./app/router/index'))
//refresh router
const refreshRoute = require('./app/router/refreshrouter')
app.use('/',refreshRoute)
app.use(express.static(path.join(__dirname, "public")));
const PORT = 4242;
app.listen(PORT, () => {
  console.log("serever running on", PORT);
});
