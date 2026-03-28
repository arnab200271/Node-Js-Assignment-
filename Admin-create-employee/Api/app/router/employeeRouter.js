const express = require('express')
const router = express.Router()
const employeecontroller = require("../controller/employeecontroller")
const autchcheck = require('../middleware/autchcheck')
router.post('/chenge-password',autchcheck,employeecontroller.chengePassword)
router.get('/profile',autchcheck,employeecontroller.dashboardEmployee)
router.put('/update/profile',autchcheck,employeecontroller.updateDashbaod)


module.exports = router