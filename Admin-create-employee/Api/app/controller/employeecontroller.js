const employeeModel = require("../model/employeeSchema");
const bcrypt = require("bcryptjs");

class employeController {
  //chenge password employee
  async chengePassword(req, res) {
    try {
      const id = req.user.id;
      const { oldPassword, newPassword } = req.body;
      const user = await employeeModel.findById(id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "user not found ",
        });
      }
      const ismatch = await bcrypt.compare(oldPassword, user.password);
      if (!ismatch) {
        return res.status(400).json({
          success: false,
          message: "password doesnot match",
        });
      }
      const salt = await bcrypt.genSalt(10);
      const newhasgpass = await bcrypt.hash(newPassword, salt);
      const data = await employeeModel.findByIdAndUpdate(
        id,
        {
          password: newhasgpass,
          isFirstLogin: false,
        },
        { new: true },
      );
      return res.status(200).json({
        success: true,
        data: data,
        message: "password update successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: true,
        message: "internel server error",
      });
    }
  }
  // dashboard employee
  async dashboardEmployee(req, res) {
    try {
      const id = req.user.id;
      const data = await employeeModel.findById(id).select("-password");
      return res.status(200).json({
        success: true,
        data: data,
        message: "dahsboard featch successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "error to feacth dashboard",
      });
    }
  }

  //update dashboard
  async updateDashbaod(req, res) {
    try {
      const id = req.user.id;
      const { name, email } = req.body;
      const emp = await employeeModel.findById(id).select("-password");
      if (!emp) {
        return res.status(400).json({
          success: false,
          message: "employee not found ",
        });
      }
      emp.name = name || emp.name;
      emp.email = email || emp.email;
      await emp.save();
      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: emp,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "internel server error",
      });
    }
  }
}
module.exports = new employeController();
