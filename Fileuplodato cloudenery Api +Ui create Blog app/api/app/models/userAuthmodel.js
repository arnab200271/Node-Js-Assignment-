const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const userSchema = new Schema(
  {
    name: {
      type:String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    about: {
      type: String,
      required: true,
    },
    is_admin: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    public_id: {
      type: String,
    },
    is_verifyed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);
const regisetruser = mongoose.model("Authproj", userSchema);
module.exports = regisetruser;
