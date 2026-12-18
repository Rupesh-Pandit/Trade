require("dotenv").config();
const jwt = require("jsonwebtoken");
const secretKey = process.env.SECRET_TOKEN;

module.exports.createSecretToken = (id) =>{
    return jwt.sign({id}, secretKey, {
        expiresIn:"1d",
    });
};