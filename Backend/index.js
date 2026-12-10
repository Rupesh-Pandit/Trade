require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");

const {HoldingModel} = require("./models/HoldingModel");
const {PositionModel} = require("./models/PositionModel");

const app = express();

const PORT = process.env.PORT || 8080;
const MONGO_URL= process.env.MONGO_URL;



mongoose.connect(MONGO_URL)
.then(()=>{
    console.log("MongoDB connected");
})
.catch((err)=>{
    console.log(err);
});




app.listen(PORT, ()=>{
    console.log(`server is running at ${PORT}`);
})