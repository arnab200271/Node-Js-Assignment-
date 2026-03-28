const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Rollbasedauth = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["employee", "admin", "manager"],
    default: "employee",
  },
  image: {
    type: String,
  },
  public_id: {
    type: String,
  },
  is_verified: {
    type: Boolean,
    default: false,
  },
  
},
{ timestamps:true }
);
const Rollbasedschema = mongoose.model("Rollbasedauth", Rollbasedauth);
module.exports = Rollbasedschema;
