require("dotenv").config();

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const { HoldingModel } = require("./models/HoldingModel");
const { PositionModel } = require("./models/PositionModel");
const { watchListModel } = require("./models/WatchListModel");
const { OrderModel } = require("./models/OrderModel");
const AuthRoute = require("./Route/AuthRoute.js");
const { verifyUser } = require("./Middleware/AuthMiddleware.js");

const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(cookieParser());

const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;

//for signUp
app.use("/api/auth", AuthRoute);

app.get("/test", (req, res) => {
  res.send("Backend is working");
});

// getting holding data from mongodb Atlas
app.get("/allHoldings",verifyUser, async (req, res) => {
  const allHoldings = await HoldingModel.find({userId:req.userId});

  res.json(allHoldings);
});

// getting holding data from mongodb Atlas
app.get("/allPositions", async (req, res) => {
  const allPositions = await PositionModel.find({});
  res.json(allPositions);
});

app.post("/buyOrder", verifyUser, async (req, res) => {
  try {
    const userId = req.userId;
   
    const day = (
      ((req.body.Buyprice - req.body.price) / req.body.price) *
      100
    ).toFixed(2);
    const avg = req.body.Buyprice;

    let newHolding = new HoldingModel({
      userId: userId,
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
      userId: req.userId,
    });

    await newHolding.save();
    await newOrder.save();

    return res.status(200).json({
      message:"Buy Order placed"
    });

  } catch (err) {
    console.log(err);
    return res.status(400).json({
      message: "Something went wrong in buy",
    });
  }
});

app.post("/sellOrder", verifyUser, async (req, res) => {
  try {
    const userId = req.userId;
    const { name, qty, Sellprice } = req.body;
    const sellQty = Number(qty);
    const sellPrice = Number(Sellprice);

    if (
      !name ||
      !Number.isSafeInteger(sellQty) ||
      sellQty <= 0 ||
      !Number.isFinite(sellPrice) ||
      sellPrice <= 0
    ) {
      return res.status(400).json({
        message: "Invalid stock name, quantity, or price",
      });
    }

    const holding = await HoldingModel.findOne({ userId: userId, name: name });

    console.log("holding, " + holding);
    if (!holding) {
      return res.status(404).send("Holing not found");
    }

    if (holding.qty < sellQty) {
      return res.status(400).send("Not enough shares");
    }

    holding.qty = holding.qty - Number(qty);

    if (holding.qty === 0) {
      await HoldingModel.findByIdAndDelete(holding._id);
    } else {
      await holding.save();
    }
    
    // Create sell order
    const sellOrder = new OrderModel({
      name: name,
      qty: qty,
      price: sellPrice,
      mode: "SELL",
      holdingId:holding._id,
      userId: userId,
    });

    await sellOrder.save();
    
    return res.status(200).json({
      message: "Stock sold successfully",
    });
  } catch (err) {
    console.log(err);

    return res.status(400).json({
      message: "Something went wrong",
    });
  }
});

app.get("/orderPlaced", verifyUser, async (req, res) => {
  try {
    const allOrderPlaced = await OrderModel.find({ userId: req.userId });

    console.log("All order", req.userId);
    console.log("User orders", allOrderPlaced);

    res.status(200).json(allOrderPlaced);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Failed to orders" });
  }
});

app.delete("/orders/:id",verifyUser, async (req, res) => {

  console.log(req.params.id);

  const order = await OrderModel.findById({
    _id:req.params.id, 
    userId:req.userId,
});

if(!order){
  return res.status(404).json({
    message:"order not found",
  });
}

  const holding = await HoldingModel.findById(order.holdingId);

  if (order.mode === "BUY") {
    if (holding) {
      holding.qty -= Number(order.qty);

      if (holding.qty <= 0) {
        await HoldingModel.findByIdAndDelete(holding._id);
      } else {
        await holding.save();
      }
    }
  } else if (order.mode === "SELL") {
    if (holding) {
      holding.qty += Number(order.qty);
      await holding.save();
    }
  }

  await OrderModel.findByIdAndDelete(req.params.id);

  res.send("order cancelled");
});

app.get("/watchList", async (req, res) => {
  const allWatchList = await watchListModel.find({});
  res.json(allWatchList);
});

// for edit form fist load data to frontend requested form the frontend
app.get("/order/:id", async (req, res) => {
  const orderData = await OrderModel.findById(req.params.id);
  res.send(orderData);
});

app.put("/order/:id", async (req, res) => {
  try {
    const updatedOrder = await OrderModel.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode,
      },
      { new: true },
    );
    res.send(updatedOrder);
  } catch (err) {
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
