const Rolesmodel = require("../models/Auth");
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
  try {
    const admin = await Rolesmodel.findOne({ role: "admin" });

    if (!admin) {
      const hashPassword = await bcrypt.hash("admin123", 10);

      await Rolesmodel.create({
        name: "Super Admin",
        email: "admin@gmail.com",
        password: hashPassword,
        role: "admin",
      });

      console.log("Default admin created");
    } else {
      console.log("Admin already exists");
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = createAdmin;
