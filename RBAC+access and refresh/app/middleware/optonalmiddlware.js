const jwt = require("jsonwebtoken");

function checkUser(req,res,next){

  const token = req.cookies.token;

  if(!token){
    res.locals.user = null;
    return next();
  }

  try{

    const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);

    req.user = decoded;
    res.locals.user = decoded;

  }catch(err){
    res.locals.user = null;
  }

  next();
}

module.exports = checkUser;