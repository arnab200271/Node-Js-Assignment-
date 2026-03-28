const ProductModel = require("../models/productSchema");
const cloudinery = require("../utils/cloudeneryconfig");

class Productcontroller {
  //create product

  async createProduct(req, res) {
    try {
      console.log(req.body)
      const { title, description, price, role } = req.body;
      const userId = req.user.id;
      if (!userId) {
        return res.status(404).json({
          success: false,
          message: "Unauthorized request ",
        });
      }
      let Image_url = "";
      let public_id = "";

      if (req.file) {
        const result = await cloudinery.uploader.upload(req.file.path, {
          folder: "RolebasedCrudimage",
        });
        Image_url = result.secure_url;
        public_id = result.public_id;
      }
      const data = await ProductModel.create({
        title,
        description,
        price,
        image: Image_url,
        createdBy: userId,
        role: req.user.role,
      });

      await data.save();
      if (req.user.role === "manager") {
        return res.redirect("/manager?success=1");
      }
      if (req.user.role === "employee") {
        return res.redirect("/profile?success=1");
      }
      if (req.user.role === "admin") {
        return res.redirect("/admin/dashboard?success=1");
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "internel server error",
      });
    }
  }
  //get product
  async getAllproduct(req, res) {
    try {
      const product = await ProductModel.find().populate(
        "createdBy",
        "name email role",
      );
      res.render("home", {
        title: "All product",
        product: product,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "internel server error",
      });
    }
  }
  async empallproduct(req, res) {
    const product = await ProductModel.find();

    res.render("dashboard/employe", {
      product: product,
      user: req.user,
      success: req.query.success,
      error: req.query.error,
    });
  }
  async managerproduct(req, res) {
    try {
      const myProduct = await ProductModel.find({
        createdBy: req.user._id,
      }).populate("createdBy", "name role email");

      const employeeProduct = await ProductModel.find({
        createdBy: { $ne: req.user._id },
      }).populate("createdBy", "name email role");

      res.render("dashboard/maneger", {
        user: req.user,
        myProduct: myProduct,
        success: req.query.success,
        error: req.query.error,
        employeeProduct: employeeProduct,
      });
    } catch (error) {
      console.log(error);
      res.send("Error loading manager dashboard");
    }
  }
  async adminPanel(req, res) {
    try {
      const product = await ProductModel.find().populate("createdBy", "name email role");

      res.render("dashboard/adminpanel", {
        product: product,
        user: req.user,
        success: req.query.success,
        error: req.query.error
      });
    } catch (error) {
      console.log(error);
      res.send("Error loading admin panel");
    }
  }
  // edit page
  async editPage(req, res) {
    try {
      const product = await ProductModel.findById(req.params.id);

      res.render("dashboard/updatepostmodal", {
        product: product,
        user: req.user,
        success: req.query.success,
        error: req.query.error,
      });
    } catch (error) {
      console.log(error);
      res.redirect("/manager");
    }
  }

  // update product
  async updateProduct(req, res) {
    try {
      console.log(req.body)
      const { id } = req.params;
      const { title, description, price, role } = req.body;
      const product = await ProductModel.findById(id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }
      let Image_url = product.image;
      let public_id = product.public_id;
      if (req.file) {
        if (product.public_id) {
          cloudinery.uploader.destroy(product.public_id);
        }
        const result = await cloudinery.uploader.upload(req.file.path, {
          folder: "RolebasedCrudimage",
        });
        Image_url = result.secure_url;
        public_id = result.public_id;
      }
      const data = await ProductModel.findByIdAndUpdate(
        id,
        { title, description, price, image: Image_url, public_id: public_id },
        { new: true },
      ).populate("createdBy", "name email role");
      if (req.user.role === "manager") {
        return res.redirect("/manager?success=1");
      }
      if (req.user.role === "admin") {
        return res.redirect("/admin/dashboard?success=1");
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        messsage: "Internel server error",
      });
    }
  }
  //delete product
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;

      const product = await ProductModel.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }
      if (product.public_id) {
        await cloudinery.uploader.destroy(product.public_id);
      }
    const result =  await ProductModel.findByIdAndDelete(id);

       if(result){
        return res.redirect("/admin/dashboard")
       }
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}
module.exports = new Productcontroller();
