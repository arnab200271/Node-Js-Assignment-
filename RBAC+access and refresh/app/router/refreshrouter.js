const express = require("express");
const router = express.Router();
const refreshTokenController = require("../controller/refreshcontroll");

router.get("/refresh-token", refreshTokenController.refreshtoken);

module.exports = router;