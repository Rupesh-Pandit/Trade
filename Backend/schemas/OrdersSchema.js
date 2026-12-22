const {Schema} = require("mongoose");

const OrdersSchema = new Schema({
    name: String,
    qty:Number,
    price: Number,
    mode:String,
    holdingId:{
        type:Schema.Types.ObjectId,
        ref:"Holding",
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    }
});

module.exports = {OrdersSchema};