const jwt = require("jsonwebtoken");

module.exports.verifyUser = (req, res, next)=>{
    const token = req.cookies?.token;
    console.log("Token received", !!token);

    if(!token){
        return res.status(401).json({
            message:"Please login first",
            success:false,
        });
    }
 
    try{
        const decode = jwt.verify(token, process.env.SECRET_TOKEN);
        console.log("user id", decode.id);
        req.userId = decode.id;
        next();
    } catch(err){
        return res.status(401).json({
            message:"Session expired. Please login again!"
        });
    }
};