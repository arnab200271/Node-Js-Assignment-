const adminModel = require("../model/adminSchema");
const employeModel = require("../model/employeeSchema");
const bcycript = require("bcryptjs");
const jwt = require("jsonwebtoken");

//Login Gate

class Authcontroller {
  async logingate(req, res) {
    try {
      const { email, password, role } = req.body;
      const admin = await adminModel.findOne({ email });
      if (admin) {
        const ismatch = await bcycript.compare(password, admin.password);
        if (!ismatch) {
          return res.status(400).json({
            success: false,
            message: "password did not match",
          });
        }
        const token = jwt.sign(
          {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
          },
          process.env.JWT_SECRET_KEY,
          { expiresIn: "2h" },
        );

        return res.status(200).json({
          success: true,
          message: "Login successful",
          token,
          user: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
          },
        });
      }

      // employee login
      const employee = await employeModel.findOne({ email });
      if (!employee) {
        return res.status(400).json({
          success: false,
          message: "invaild credential",
        });
      }
      if (employee.status !== "active") {
        return res.status(403).json({
          success: false,
          message: "Your account has been deactivated. Please contact admin.",
        });
      }
      const ismatch = await bcycript.compare(password, employee.password);
      if (!ismatch) {
        return res.status(400).json({
          success: false,
          message: "password did not match",
        });
      }
      const token = jwt.sign(
        {
          id: employee._id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "2h" },
      );

      return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: employee._id,
          name: employee.name,
          email: employee.email,
           role: employee.role
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "internel server error",
      });
    }
  }
}
module.exports = new Authcontroller()