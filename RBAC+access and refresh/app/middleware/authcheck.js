const jwt = require("jsonwebtoken");

const AuthCheck = (req, res, next) => {
  if (req.cookies && req.cookies.token) {
    jwt.verify(req.cookies.token, process.env.JWT_SECRET_KEY, (err, data) => {

      if (err || !data) {
        //console.log(" Token invalid or expired for:", req.path);

       
        if (req.path === "/refresh-token") {
          return res.redirect("/login/view");
        }

        return res.redirect("/refresh-token"); 
      }

      //console.log(" Token valid:", data);

      req.user = data;
      next();
    });
  } else {
    return res.redirect("/login/view");
  }
};

module.exports = AuthCheck;