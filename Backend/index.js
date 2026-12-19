require("dotenv").config();


const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const { HoldingModel } = require("./models/HoldingModel");
const { PositionModel } = require("./models/PositionModel");
const {watchListModel} = require("./models/WatchListModel");
const { OrderModel } = require("./models/OrderModel");
const AuthRoute = require("./Route/AuthRoute.js");




const app = express();
app.use(cors({
  origin:["http://localhost:3000","http://localhost:3001"],
  credentials:true,
}));
app.use(bodyParser.json());
app.use(cookieParser());

const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;




//for signUp
app.use("/api/auth", AuthRoute);

app.get("/test", (req, res)=>{
  res.send("Backend is working");
});

// getting holding data from mongodb Atlas
app.get("/allHoldings", async (req, res) => {
  const allHoldings = await HoldingModel.find({});
  res.json(allHoldings);
});

// getting holding data from mongodb Atlas
app.get("/allPositions", async (req, res) => {
  const allPositions = await PositionModel.find({});
  res.json(allPositions);
});

app.post("/buyOrder", async (req, res) => {
  console.log(req.body);
  
    const day = (((req.body.Buyprice - req.body.price) / req.body.price) *100).toFixed(2);
    const avg = req.body.Buyprice;

    let newHolding = new HoldingModel({
      name: req.body.name,
      qty: req.body.qty,
      avg: avg,
      price: req.body.price,
      net: `${req.body.net}%`,
      day: `${day}%`,
      isLoss: req.body.isLoss,
    });

    let newOrder = new OrderModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.Buyprice,
      mode: req.body.mode,
      holdingId: newHolding._id,
    });

    await newHolding.save();
    await newOrder.save();
  
  res.send("order saved");
});

app.post("/sellOrder", async (req, res) => {
  const holding = await HoldingModel.findOne({ name: req.body.name });
  console.log("holding, " + holding);
  if (!holding) {
    return res.status(404).send("Holing not found");
  }

  if (holding.qty < req.body.qty) {
    return res.status(400).send("Not enough shares");
  }

  holding.qty = holding.qty - Number(req.body.qty);

  if (holding.qty == 0) {
    await HoldingModel.findByIdAndDelete(holding._id);
  } else {
    await holding.save();
  }

  const sellOrder = new OrderModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.Sellprice,
    mode: "SELL",
  });

  await sellOrder.save();
  res.send("Stock sold");
});

app.get("/orderPlaced", async (req, res) => {
  const allOrderPlaced = await OrderModel.find({});

  res.json(allOrderPlaced);
});



app.delete("/orders/:id", async (req, res) => {
  console.log(req.params.id);

  
  const order = await OrderModel.findById(req.params.id);

  const holding = await HoldingModel.findById(order.holdingId);

  if(order.mode=== "BUY"){
    if(holding){
      holding.qty -= Number(order.qty);

      if(holding.qty <=0){
        await HoldingModel.findByIdAndDelete(holding._id);
      } else {
        await holding.save();
      }
    }
  } else if(order.mode === "SELL"){
    if(holding){
      holding.qty += Number(order.qty);
      await holding.save();
    }
  }

  await OrderModel.findByIdAndDelete(req.params.id);

  res.send("order cancelled");
});


app.get("/watchList", async(req, res)=>{
  const allWatchList = await watchListModel.find({});
  res.json(allWatchList);
});

// for edit form fist load data to frontend requested form the frontend
app.get("/order/:id", async(req, res)=>{
   const orderData =await OrderModel.findById(req.params.id);
   res.send(orderData);
});

app.put("/order/:id", async(req, res)=>{
  try{
  const updatedOrder = await OrderModel.findByIdAndUpdate(
    req.params.id,
    {
      name:req.body.name,
      qty:req.body.qty,
      price:req.body.price,
      mode:req.body.mode,
    }, 
    {new:true}
  );
  res.send(updatedOrder);
} catch(err){
  console.log(err);
  res.status(500).send("Error Updating the order");
}
});
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(PORT, () => {
  console.log(`server is running at ${PORT}`);
});
