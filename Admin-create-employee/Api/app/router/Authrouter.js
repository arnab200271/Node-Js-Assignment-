const express = require('express')
const router = express.Router()
const Authcontroller = require("../controller/authcontroller")

router.post('/login',Authcontroller.logingate)


module.exports = router