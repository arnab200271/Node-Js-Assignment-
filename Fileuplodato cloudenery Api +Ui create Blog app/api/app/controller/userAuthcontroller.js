const userAuthmodel = require("../models/userAuthmodel");
const { joiValidation } = require("../utils/joivalidation");
const cloudenary = require("../utils/cloudeneryconfig");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { signjoivalidation } = require("../utils/signinvalidation");

class authcontroller {
  async register(req, res) {
    // console.log("Register hit at:", Date.now());
    try {
      const { error, value } = await joiValidation.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          messgae: error.details[0].message,
        });
      }
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Image is required",
        });
      }
      const existuser = await userAuthmodel.findOne({ email: value.email });

      if (existuser) {
        return res.status(400).json({
          success: false,
          messgae: "user alredy exist",
        });
      }
      //console.log("Uploading image...");
      const result = await cloudenary.uploader.upload(req.file.path, {
        folder: "profile",
      });
      //console.log("Uploading image...",result);
      const salt = await bcrypt.genSalt(10);
      const hasgpassword = await bcrypt.hash(value.password, salt);
      const newuser = await userAuthmodel.create({
        name: value.name,
        email: value.email,
        password: hasgpassword,
        about: value.about,
        image: result.secure_url,
        public_id: result.public_id,
      });
      return res.status(201).json({
        success: true,
        data: {
          name: newuser.name,
          email: newuser.email,
          password: newuser.password,
          about: newuser.about,
          image: newuser.image,
        },
        message: "User created successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
  async loginuser(req, res) {
    try {
      const { error, value } = await signjoivalidation.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
      }
      const user = await userAuthmodel.findOne({ email: value.email });
      if (!user) {
        return res.status(400).json({
          success: false,
          message: "user not found",
        });
      }
      const isMatch = await bcrypt.compare(value.password, user.password);
      if (!isMatch) {
        return res.status(404).json({
          success: false,
          message: " password doesnot match",
        });
      }
      if (user && user.is_admin === "user") {
        const token = jwt.sign(
          {
            id: user._id,
            name: user.name,
            email: user.email,
            about: user.about,
            image: user.image,
          },
          process.env.JWT_SECRET_KEY,
          { expiresIn: "1h" },
        );
        return res.status(200).json({
          success: true,
          data: {
            id: user._id,
            name: user.name,
            email: user.email,
            about: user.about,
            image: user.image,
          },
          token: token,
          message: "user login successfully",
        });
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "login failed",
      });
    }
  }
  async dashboard(req, res) {
    try {
      const user = await userAuthmodel
        .findById(req.user.id)
        .select("-password");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
      return res.status(200).json({
        success: true,
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          about: user.about,
          image: user.image,
        },
        message: "dashboard visit successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "faild to load dashboard data",
      });
    }
  }
  async profileUpdate(req, res) {
    try {
      //console.log(req.body);
      const userId = req.user.id;
      const { error, value } = await joiValidation.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
      }
      const user = await userAuthmodel.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "user not found",
        });
      }
      if (value.name) {
        user.name = value.name;
      }
      if (value.email) {
        user.email = value.email;
      }
      if (value.about) {
        user.about = value.about;
      }
      if (value.password) {
        const salt = await bcrypt.genSalt(10);
        const hashgpassword = await bcrypt.hash(value.password, salt);
        user.password = hashgpassword;
      }
      if (req.file) {
        if (user.public_id) {
          await cloudenary.uploader.destroy(user.public_id);
        }

        const result = await cloudenary.uploader.upload(req.file.path, {
          folder: "profile",
        });

        user.image = result.secure_url;
        user.public_id = result.public_id;
      }
      await user.save();
      return res.status(200).json({
        success: true,
        data: {
          name: user.name,
          about: user.about,
          email: user.email,
          image: user.image,
        },
        message: "user profile update successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }
}
module.exports = new authcontroller();
