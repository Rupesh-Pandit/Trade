import React, { useContext, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";
import Draggable from "react-draggable";
import axios from "axios";
import BuyValidation from "./validation/BuyValidation";

const BuyActionWindow = ({ stock }) => {
  const nodeRef = useRef(null);
  const generalContext = useContext(GeneralContext);

  const [stockQty, setStockQty] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (nodeRef.current && !nodeRef.current.contains(e.target)) {
        generalContext.closeBuyWindow();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [generalContext.closeBuyWindow]);

  const handleBuyClick = async () => {
    const validationErrors = BuyValidation(stockQty, stockPrice);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/buyOrder`,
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <Draggable nodeRef={nodeRef}>
      <div className="containerClass " id="buy-window" ref={nodeRef}>
        <span
          style={{ textAlign: "center", color: "blue", marginBottom: "1rem" }}
        >
          Stock-Name: {stock.name}
        </span>
        <div className="">
          <div className="inputs">
            <fieldset className="fieldset">
              <legend>Qty.</legend>
              <input
                type="number"
                name="qty"
                id="qty"
                onChange={(e) => {
                  setStockQty(e.target.value);
                  setErrors((prev) => ({ ...prev, qty: "" }));
                }}
                value={stockQty}
              />
              {errors.qty && <p className="error-message">{errors.qty}</p>}
            </fieldset>

            <fieldset className="fieldset">
              <legend>Price</legend>
              <input
                type="number"
                name="price"
                step="0.05"
                onChange={(e) => {
                  setStockPrice(e.target.value);
                  setErrors((prev) => ({ ...prev, price: "" }));
                }}
                value={stockPrice}
              />
              {errors.price && <p className="error-message">{errors.price}</p>}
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
