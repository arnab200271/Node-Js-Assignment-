const express = require('express')
const router = express.Router()
const cloudineryUpload = require("../utils/cloudineryUploads")
const Authcontroller = require("../controller/Rollcontroller")
const authcheck = require("../middleware/middleware")
const Authchek = require('../middleware/authcheck')
// Api route
router.post('/register',cloudineryUpload.single('image'),Authcontroller.createData)
router.post('/login',Authcontroller.login)
router.get('/dashboard', authcheck,Authcontroller.dashbaord)
router.get('/logout', Authchek,Authcontroller.logout)


module.exports = router
