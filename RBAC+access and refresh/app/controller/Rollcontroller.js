const Rolesmodel = require("../models/Auth");
const cloudinery = require("../utils/cloudeneryconfig");
const jwt = require("jsonwebtoken");
const bycript = require("bcryptjs");

class Authenticationcontroller {
  //home
  async homepage(req, res) {
    res.render("home", {
      title: "Home page",
    });
  }
  //ejs render register page
  async regview(req, res) {
    res.render("auth/register", {
      title: "Register",
    });
  }
  //ejs render Login page
  async loginview(req, res) {
    res.render("auth/login", {
      title: "Login",
    });
  }
  async profile(req, res) {
    res.render("employe", {
      user: req.user || null,
      title: "Home page",
    });
  }
  //<========>
  //register
  async createData(req, res) {
    try {
      const { name, email, password } = req.body;
      const existsemail = await Rolesmodel.findOne({ email });
      if (existsemail) {
        return res.status(400).json({
          success: false,
          message: "email alredy exist",
        });
      }
      let image = "";
      if (req.file) {
        const result = await cloudinery.uploader.upload(req.file.path, {
          folder: "Rolebased image",
        });
        image = result.secure_url;
      }
      const salt = await bycript.genSalt(10);
      const hasgpssword = await bycript.hash(password, salt);
      const user = new Rolesmodel({
        name,
        email,
        password: hasgpssword,
        image,
      });
      const success = await user.save();
      if (success) {
        res.redirect("/login/view");
      } else {
        res.redirect("reg/view");
      }
    } catch (error) {
      console.log(error);
    }
  }
  //login
  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await Rolesmodel.findOne({ email });
      if (!user) {
        return res.status(400).json({
          success: false,
          message: "invalid email or password",
        });
      }
      const matchpassword = await bycript.compare(password, user.password);
      if (!matchpassword) {
        return res.status(400).json({
          success: false,
          message: "Invalid email or password",
        });
      }
      const token = jwt.sign(
        {
          id: user._id,
          email: user.email,
          role: user.role,
          image: user.image,
          name: user.name,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: "10s",
        },
      );
      const refreshToken = jwt.sign(
        {
          id: user._id,
        },
        process.env.REFRESH_SECRET,
        { expiresIn: "7d" },
      );

      res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
      });

      res.cookie("refreshtoken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
      });
      if (user.role === "admin") {
        res.redirect("/admin/dashboard");
      }
      if (user.role === "employee") {
        res.redirect("/profile");
      }
      if (user.role === "manager") {
        res.redirect("/manager");
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Internel server error",
      });
    }
  }
  //dashboard
  async dashbaord(req, res) {
    try {
      const user = await Rolesmodel.findById(req.user.id).select("-password");

      res.render("dashboard/employe", {
        user: user,
      });
    } catch (error) {
      console.log(error);
    }
  }
  // manger dashboard
  async mangerdashbaord(req, res) {
    try {
      const user = await Rolesmodel.findById(req.user.id).select("-password");

      if (!req.user) {
        return res.redirect("/login/view");
      }

      res.render("dashboard/maneger", {
        user: user,
      });
    } catch (error) {
      console.log(error);
    }
  }
  //admin dashboard
  async adminDashboard(req, res) {
    const user = await Rolesmodel.findById(req.user.id).select("-password");

    res.render("dashboard/adminpanel", {
      user: user,
    });
  }
  //log out
  async logout(req, res) {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
    });

    res.clearCookie("refreshtoken", {
      httpOnly: true,
      sameSite: "lax",
    });
    return res.redirect("/");
  }
}
module.exports = new Authenticationcontroller();
