const checkAdmin = async(req,res,next)=>{
    if(req.user.role==="admin"){
        next()
    }else{
        return res.status(403).json({
               success:false,
               message:"Access denied"
        })
    }
}
module.exports = checkAdmin