const {model} = require("mongoose");

const  {WatchListSchema} =require( "../schemas/WatchListSchema");


const watchListModel =  model("watchList", WatchListSchema);

module.exports = {watchListModel};