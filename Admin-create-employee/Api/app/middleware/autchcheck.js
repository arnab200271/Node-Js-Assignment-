const jwt = require("jsonwebtoken");

const authcheck = async (req, res, next) => {
  try {
    const headers = req.headers?.authorization || req.headers?.accesstoken;
   
    if (!headers) {
      return res.status(400).json({
        success: false,
        message: "token not found",
      });
    }
    const token = headers.startsWith("Bearer") ? headers.split(" ")[1] : headers;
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

module.exports = authcheck
