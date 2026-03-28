const express = require('express')
const router = express.Router()
const admincontroller = require("../controller/admincontroller")
const checkAdmin = require("../middleware/adminmiddlware")
const authcheck = require('../middleware/autchcheck')
router.post('/create/employee',authcheck,checkAdmin,admincontroller.Employecreate)
router.get('/admin/employee',authcheck,checkAdmin,admincontroller.adminEmployee)
router.patch('/admin/employee/:id/status',authcheck,checkAdmin,admincontroller.Employeestatus)


module.exports = router