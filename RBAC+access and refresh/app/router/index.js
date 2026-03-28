const express = require('express')
const router = express.Router()

const rolebasedrouter = require('./roleBasedauth')
const productrouter = require('./productRouter')
const authejsroute = require('../router/ejsRouter')
router.use('/api/v1',rolebasedrouter)
router.use(productrouter)
router.use(authejsroute)
module.exports = router