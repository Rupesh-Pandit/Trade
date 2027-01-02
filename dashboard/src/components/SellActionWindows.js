import React, { useContext, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";
import Draggable from "react-draggable";
import axios from "axios";
import Validation from "./validation/BuyValidation";

const SellActionWindows = ({ stock }) => {
  const nodeRef = useRef(null);
  const generalContext = useContext(GeneralContext);

  const [stockQty, setStockQty] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [errors, setErrors]= useState({});
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    const handleClickOutside = (e)=>{
      if(nodeRef.current && !nodeRef.current.contains(e.target)){
        generalContext.closeSellWindow();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return ()=>{
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [generalContext.closeSellWindow]);

  const handleSellClick =async () => {


    const validationErrors = Validation(stockQty, stockPrice);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try{
    const response = await axios.post(
      `${process.env.REACT_APP_API_URL}/sellOrder`,
      {
        name: stock.name,
        qty: stockQty,
        Sellprice: stockPrice,
        mode: "SELL",
        price: stock.price,
        net: stock.percent,
        isLoss: stock.isLoss,
      },
      { withCredentials: true },
    );
    alert(response.data.message);

    generalContext.closeSellWindow();
  } catch(err){
    alert(
      err.response?.data?.message || 
      "Something went wrong"
    )
  }
  };
    
  const handleCancelClick = () => {
    generalContext.closeSellWindow();
    
  };

  return (
    <Draggable nodeRef={nodeRef}>
      <div className="containerClass" id="buy-window" ref={nodeRef}>
        <span style={{textAlign:"center", color:"blue", marginBottom:"1rem"}}>Stock-Name: {stock.name}</span>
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
            <Link to="" className="btn btn-blue" onClick={handleSellClick}>
              Sell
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

export default SellActionWindows;
