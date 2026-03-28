const jwt = require("jsonwebtoken");


const authcheck = async (req, res, next) => {
  try {
   // console.log("Authorization Header:", req.headers.authorization);
    const authheaders =
      req.headers.authorization

   if (!authheaders || !authheaders.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Invalid or missing token",
      });
    }
    const token = authheaders.split(" ")[1]
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decode;
    next()
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};
module.exports = authcheck;
