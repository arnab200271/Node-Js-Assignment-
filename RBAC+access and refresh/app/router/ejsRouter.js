const express = require("express");
const router = express.Router();
const Authcontroller = require("../controller/Rollcontroller");
const Productcontroller = require('../controller/ProductController')
//const Productcontroller = require("../controller/Rollcontroller");
const guestcheck = require("../middleware/guestcheck");
const Authcheck = require("../middleware/authcheck");
const rolecheck = require("../middleware/Rollmiddlware");
// ejs route
router.get("/reg/view", Authcontroller.regview);
router.get("/login/view", Authcontroller.loginview);
router.get(
  "/profile",
  Authcheck,
  rolecheck("employee", "admin"),
  Authcontroller.dashbaord,
);
router.get("/admin/dashboard", Authcheck, Authcontroller.adminDashboard);
router.get("/dashboard", Authcheck,Authcontroller.profile);
router.get("/manager", Authcheck,Authcontroller.mangerdashbaord);
router.get("/", guestcheck, Authcontroller.homepage);

module.exports = router;
