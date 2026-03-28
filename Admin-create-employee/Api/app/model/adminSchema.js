const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const admincreadential = new Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["admin", "employee"],
    default: "employee",
  },
});
const admindata = mongoose.model("adminone", admincreadential);
module.exports = admindata;
