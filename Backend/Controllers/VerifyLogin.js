const User = require("../schemas/UserSchema");

module.exports.VerifyLogin =async(req, res, )=>{
    try{
        const user = await User.findById(req.userId).select("-password");

        if(!user){
           return res.status(401).json({
            success:false,
            message:"User not found",
           });
        }

        res.status(200).json({
            success:true,
            user,
        });
    } catch(err){
        res.status(500).json({
            message:"server error"
        })
    }
}