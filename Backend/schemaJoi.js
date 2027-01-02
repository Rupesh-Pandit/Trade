const joi = require("joi");

module.exports.holdingValidate = joi.object({
    name: joi.string().trim().required(),
    qty: joi.number().integer().positive().required(),
    avg: joi.number().positive().required(),
    price: joi.number().positive().required(),
    net: joi.string().required(),
    day: joi.string().required(),
    isLoss: joi.boolean().required()
});


module.exports.orderValidate = joi.object({
    name: joi.string().trim().required(),
    qty: joi.number().integer().positive().required(),
    price: joi.number().positive().required(),
    mode: joi.string().valid("BUY", "SELL").required()
});



 module.exports.positionValidate =joi.object({
     product: joi.string().trim().required(),
    name: joi.string().trim().required(),
     qty: joi.number().integer().positive().required(),
    avg: joi.number().positive().required(),
    price: joi.number().positive().required(),
    net: joi.string().required(),
    day: joi.string().required(),
    isLoss: joi.boolean().required(),
});


module.exports.userValidate = joi.object({
    username: joi.string().trim().min(3).max(30).required()
        .messages({
            "string.empty": "Username is required!",
            "string.min": "Username must contain at least 3 characters!",
            "any.required": "Username is required!"
        }),

    email: joi.string().trim().email().required()
        .messages({
            "string.empty": "Email is required!",
            "string.email": "Please enter a valid email address!",
            "any.required": "Email is required!"
        }),

    password: joi.string().min(8).required()
        .messages({
            "string.empty": "Password is required!",
            "string.min": "Password must contain at least 8 characters!",
            "any.required": "Password is required!"
        })
});

module.exports.watchListValidate = joi.object({
    name: joi.string().trim().required(),
    price: joi.number().positive().required(),
    percent: joi.string().required(),
    isDown: joi.boolean().required(),
});


module.exports.sellOrderValidate = joi.object({
    name: joi.string().trim().required(),
    qty: joi.number().integer().positive().required(),
    Sellprice: joi.number().positive().required(),
    mode: joi.string().valid("SELL").required(),
    price: joi.number().positive().required(),
    net: joi.string().required(),
    
});

module.exports.buyOrderValidate = joi.object({
    name: joi.string().trim().required(),
    qty: joi.number().integer().positive().required(),
    Buyprice: joi.number().positive().required(),
    mode: joi.string().valid("BUY").required(),
    price: joi.number().positive().required(),
    net: joi.string().required(),
   
});