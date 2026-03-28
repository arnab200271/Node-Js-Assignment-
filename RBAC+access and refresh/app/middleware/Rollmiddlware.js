function roleCheck(...roles){
    return function(req,res,next){
        const chekcRole = req.user.role
         if(!roles.includes(chekcRole)){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            })
         }
         next()
    }
}
module.exports = roleCheck