const jwt = require("jsonwebtoken");

const guestCheck = (req,res,next)=>{

const token = req.cookies.token;

if(token){

try{

const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);

if(decoded.role === "employee"){
return res.redirect("/profile");
}

if(decoded.role === "manager"){
return res.redirect("/manager");
}

if(decoded.role === "admin"){
return res.redirect("/admin/dashboard");
}

}catch(err){
next();
}

}else{

next();

}

}

module.exports = guestCheck;