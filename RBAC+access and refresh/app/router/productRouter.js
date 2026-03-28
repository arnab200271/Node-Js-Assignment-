const express = require("express");
const router = express.Router();
const cloudineryUpload = require("../utils/cloudineryUploads");
const Productcontroller = require("../controller/ProductController");
const authcheck = require("../middleware/authcheck");
const Rollcheck = require("../middleware/Rollmiddlware");
const  guestCheck = require("../middleware/guestcheck")
//update product
router.post(
  "/create/product",
  cloudineryUpload.single("image"),
  authcheck,
  Rollcheck("admin", "manager", "employee"),
  Productcontroller.createProduct,
);
//Get all product
router.get("/",guestCheck,Productcontroller.getAllproduct);
router.get("/profile",authcheck,Productcontroller.empallproduct);
router.get("/manager",authcheck,Productcontroller.managerproduct);
router.get("/admin/dashboard",authcheck,Productcontroller.adminPanel);
// Edit page
router.get(
  "/edit/:id",
  authcheck,
  Rollcheck("admin","manager"),
  Productcontroller.editPage
)
//update all product
router.post(
  "/update/:id",
  cloudineryUpload.single("image"),
  authcheck,
  Rollcheck("admin", "manager"),
  Productcontroller.updateProduct,
);
//delete product
router.get(
  "/delete/:id",
   authcheck,
  Rollcheck("admin"),
  Productcontroller.deleteProduct,
);
module.exports = router;
