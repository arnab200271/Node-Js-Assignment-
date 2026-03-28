const jwt = require("jsonwebtoken");
const Rolesmodel = require("../models/Auth"); 

class refreshtokencontroller {
  async refreshtoken(req, res) {
    try {
      const refreshToken = req.cookies.refreshtoken;

      if (!refreshToken) {
        return res.redirect("/login/view");
      }

      jwt.verify(
        refreshToken,
        process.env.REFRESH_SECRET,
        async (err, data) => {
          if (err) {
            
            return res.redirect("/login/view");
          }

          const user = await Rolesmodel.findById(data.id);

          if (!user) {
            return res.redirect("/login/view");
          }

          const newAccessToken = jwt.sign(
            {
              id: user._id,
              email: user.email,
              role: user.role,
              name: user.name,
              image: user.image,
            },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "10s" },
          );

          res.cookie("token", newAccessToken, {
            httpOnly: true,
            sameSite: "strict",
          });

          return res.redirect("/");
        },
      );
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}

module.exports = new refreshtokencontroller();
