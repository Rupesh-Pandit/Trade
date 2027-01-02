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

const {
  editValidate,
  holdingValidate,
  orderValidate,
  positionValidate,
  userValidate,
  watchListValidate,
  sellOrderValidate,
  buyOrderValidate,
} = require("./schemaJoi.js");
const validateSchema = require("./Middleware/validateSchema.js");
const errorMiddleware = require("./Middleware/errorMiddleware.js");

const app = express();
app.use(
  cors({
    origin: [process.env.FRONTEND_URL, process.env.DASHBOARD_URL],
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;


//for signUp
app.use("/api/auth", AuthRoute);

app.get("/test", (req, res) => {
  res.send("Backend is working");
});

// getting holding data from mongodb Atlas
app.get("/allHoldings", verifyUser, async (req, res,next) => {
  try {
    const allHoldings = await HoldingModel.find({ userId: req.userId });

    if (!allHoldings) {
            const error = new Error("Holding is not found");
            error.statusCode = 404;
            return next(error);
        }

    return res.status(200).json(allHoldings);
  } catch (err) {
    next(err);
  }
});

// getting holding data from mongodb Atlas
app.get("/allPositions", verifyUser, async (req, res, next) => {
  try {
    const allPositions = await PositionModel.find({});

    if(!allPositions){
      const error = new Error("Position data is not found");
      error.statusCode = 404;
      return next(error);

    }
    res.status(200).json(allPositions);


  } catch (err) {
    next(err);
  }
});

app.post("/buyOrder",verifyUser, validateSchema(buyOrderValidate),async (req, res, next) => {
    try {
      console.log(req.body);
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
        message: "Buy Order placed",
      });
    } catch (err) {
      next(err);
    }
  },
);

app.post(
  "/sellOrder",
  verifyUser,
  validateSchema(sellOrderValidate),
  async (req, res, next) => {
    try {
      const userId = req.userId;
      const { name, qty, Sellprice } = req.body;

      const holding = await HoldingModel.findOne({
        userId: userId,
        name: name,
      });

      if (!holding) {
        const error = new Error ("Holding not found");
        error.statusCode = 404;
        return next(error);
      }

      if (holding.qty < qty) {
       const error = new Error ("We not have enough Share");
        error.statusCode = 400;
        return next(error);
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
        price: Sellprice,
        mode: "SELL",
        holdingId: holding._id,
        userId: userId,
      });

      await sellOrder.save();

      return res.status(200).json({
        message: "Stock sold successfully",
      });
    } catch (err) {
      next(err);
    }
  },
);

app.get("/orderPlaced", verifyUser, async (req, res, next) => {
  try {
    const allOrderPlaced = await OrderModel.find({ userId: req.userId });
  
    res.status(200).json(allOrderPlaced);
  } catch (err) {
    next(err);
  }
});

app.delete("/orders/:id", verifyUser, async (req, res, next) => {

 try{

  if(!mongoose.isValidObjectId(req.params.id)){
    const error = new Error("Invalid Order Id");
    error.statusCode = 400;
    return next(error);
  }

  const order = await OrderModel.findOne({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!order) {
       const error = new Error("Order not found");
       error.statusCode = 404;
       return next(error);
  }

  const holding = await HoldingModel.findOne({
      _id: order.holdingId,
  userId: req.userId,
  });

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

   } catch(err){
    next(err);
   }
});

app.get("/watchList", verifyUser, async (req, res, next) => {
  try{
const allWatchList = await watchListModel.find({});
  

  if(allWatchList.length === 0){
            const error = new Error("WatchList not found");
            error.statusCode = 404;
            return next(error);
       
  }
  res.status(200).json(allWatchList);
  } catch(err){
    next(err);
  }
  
});

// for edit form fist load data to frontend requested form the frontend
app.get("/order/:id",verifyUser, async (req, res, next) => {
  try{
    
    if(!mongoose.isValidObjectId(req.params.id)){
        const error = new Error("Invalid Order ID");
        error.statusCode = 400;
        return next(error);
      }
  const orderData = await OrderModel.findOne({
    _id:req.params.id,
    userId:req.userId,
  });
   if (!orderData) {
            const error = new Error("Order not found");
            error.statusCode = 404;
            return next(error);
        }

  res.status(200).send(orderData);
  } catch(err){
    next(err);
  }

});

app.put(
  "/order/:id",
  verifyUser,
  validateSchema(orderValidate),
  async (req, res, next) => {
    try {

      if(!mongoose.isValidObjectId(req.params.id)){
        const error = new Error("Invalid Order ID");
        error.statusCode = 400;
        return next(error);
      }
      const updatedOrder = await OrderModel.findOneAndUpdate(
        {_id:req.params.id, userId:req.userId},
        {
          name: req.body.name,
          qty: req.body.qty,
          price: req.body.price,
          mode: req.body.mode,
        },
        { new: true , runValidators:true},
      );

      if(!updatedOrder){
        const error = new Error("Order not found");
        error.statusCode = 404;
        return next(error);
      }

      res.status(200).send(updatedOrder);
    } catch (err) {
      next(err);
    }
  },
);
app.use((req, res, next)=>{
  const error = new Error("Route not found");
  error.statusCode = 404;
  next(error);
})
app.use(errorMiddleware);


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
