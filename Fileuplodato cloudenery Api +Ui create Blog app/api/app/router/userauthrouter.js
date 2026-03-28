const express = require("express");
const router = express.Router();
const userauthcontroll = require("../controller/userAuthcontroller");
//const { uploader } = require('../utils/cloudeneryconfig')
const uplodTocloudenary = require("../utils/cloudenaryUplod");
const authcheck = require("../middleware/middleware");

router.post(
  "/register",
  uplodTocloudenary.single("image"),
  userauthcontroll.register,
);
router.post('/login',userauthcontroll.loginuser)
router.get('/profile',authcheck,userauthcontroll.dashboard)
router.put('/profile/update',authcheck,uplodTocloudenary.single('image'),userauthcontroll.profileUpdate)
module.exports = router;
