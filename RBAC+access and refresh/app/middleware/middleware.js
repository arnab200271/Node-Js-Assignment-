require("dotenv").config();
const jwt = require("jsonwebtoken");

const Authcheck = function (req, res, next) {
  try {
    const headers = req.headers?.authorization || req.headers?.accesstoken;
   // console.log(headers);
    if (!headers) {
      return res.status(400).json({
        success: false,
        message: "cannot find token",
      });
    }
    const token = headers.startsWith("Bearer")
      ? headers.split(" ")[1]
      : headers;
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decode;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};
module.exports = Authcheck;
