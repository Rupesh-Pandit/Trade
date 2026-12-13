const {Schema} = require("mongoose");

const OrdersSchema = new Schema({
    name: String,
    qty:Number,
    price: Number,
    mode:String,
    holdingId:{
        type:Schema.Types.ObjectId,
        ref:"Holding",
    }
});

module.exports = {OrdersSchema};