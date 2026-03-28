const express = require("express");
const router = express.Router();
const blogpostcontroller = require("../controller/blogcontroller");
//const { uploader } = require('../utils/cloudeneryconfig')
const uplodTocloudenary = require("../utils/cloudenaryUplod");
const authcheck = require("../middleware/middleware");

router.post(
  "/create/blog",
  uplodTocloudenary.single("image"),
  authcheck,
  blogpostcontroller.createpost,
);
router.get("/get/blog", blogpostcontroller.getBlogpost);
router.get("/singlepost/:id", blogpostcontroller.getSingalepost);
router.put("/updateblog/:id", authcheck, uplodTocloudenary.single('image'),blogpostcontroller.updateBlog);
router.delete("/delete/:id", authcheck,blogpostcontroller.deletepost);

module.exports = router;
