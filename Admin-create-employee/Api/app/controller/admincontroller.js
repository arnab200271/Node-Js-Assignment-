const employeModel = require("../model/employeeSchema");
const autopassword = require("../utils/passworsgenarator");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");
class admincontroller {
  //create employee
  async Employecreate(req, res) {
    try {
      const { name, email } = req.body;
      const existEmail = await employeModel.findOne({ email });
      if (existEmail) {
        return res.status(400).json({
          success: false,
          message: "email alredy exist",
        });
      }
      const temppasssword = autopassword();
      const salt = await bcrypt.genSalt(10);
      const hashgpassword = await bcrypt.hash(temppasssword, salt);
      const count = await employeModel.countDocuments();
      const employeeId = "EMP" + String(count + 1).padStart(3, "0");
      const user = await employeModel.create({
        name: name,
        employeeId: employeeId,
        email: email,
        password: hashgpassword,
        isFirstLogin: true,
        status: "active",
      });
      await sendEmail(email, temppasssword);
      return res.status(201).json({
        success: true,
        message:
          "Employee created successfully please check email and reset the password",
        user,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "server error",
        error: error.message,
      });
    }
  }
  //get admin employee
  async adminEmployee(req, res) {
    try {
      const data = await employeModel.find().select("-password");
      return res.status(200).json({
        success: true,
        data: data,
        message: " All Employee create by admin",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internel Server Error",
      });
    }
  }
  // employe status active inactive
  async Employeestatus(req, res) {
    try {
      const { id } = req.params;
      const employee = await employeModel.findById(id);
      if (!employee) {
        return res.status(404).json({
          success: false,
          message: "employe not found",
        });
      }
      if (employee.status === "active") {
        employee.status ="inactive";
      } else {
        employee.status = "active";
      }
      await employee.save();
      res.status(200).json({
        success: true,
        message: `Employee ${employee.status} successfully`,
       employee,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }
}
module.exports = new admincontroller();
