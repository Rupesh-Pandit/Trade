import React, { useContext, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";
import Draggable from "react-draggable";
import axios from "axios";

const BuyActionWindow = ({ stock }) => {
  const nodeRef = useRef(null);
  const generalContext = useContext(GeneralContext);

  const [stockQty, setStockQty] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  const handleBuyClick = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/buyOrder",
        {
          name: stock.name,
          qty: stockQty,
          Buyprice: stockPrice,
          mode: "BUY",
          price: stock.price,
          net: stock.percent,
          isLoss: stock.isLoss,
        },
        { withCredentials: true },
      );
      alert(response.data.message);
      generalContext.closeBuyWindow();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Draggable nodeRef={nodeRef}>
      <div className="containerClass " id="buy-window" ref={nodeRef}>
        <div className="">
          <div className="inputs">
            <fieldset className="fieldset">
              <legend>Qty.</legend>
              <input
                type="number"
                name="qty"
                id="qty"
                onChange={(e) => setStockQty(e.target.value)}
                value={stockQty}
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend>Price</legend>
              <input
                type="number"
                name="price"
                step="0.05"
                onChange={(e) => setStockPrice(e.target.value)}
                value={stockPrice}
              />
            </fieldset>
          </div>
        </div>

        <div className="buttons">
          <span>Margin required RS: 140.65</span>
          <div>
            <Link to="" className="btn btn-blue" onClick={handleBuyClick}>
              Buy
            </Link>
            <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </Draggable>
  );
};

export default BuyActionWindow;
