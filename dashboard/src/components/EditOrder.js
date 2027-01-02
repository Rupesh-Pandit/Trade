import React from "react";
import { useState, useEffect } from "react";
import "./editOrder.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import TopBar from "./TopBar";
import EditOrderValidation from "./validation/EditOrderValidation";

function EditOrder() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [order, setOrder] = useState({
    name: "",
    qty: "",
    price: "",
    mode: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
   let response= axios
      .get(`${process.env.REACT_APP_API_URL}/order/${id}`, { withCredentials: true })
      .then((res) => {
        setOrder(res.data);
      })
      .catch((err) => {
        const message =
          err.response?.data?.message ||
          "Something went wrong while fetching the order";
        navigate("/error", {
          state: {
            message,
            redirectTo: "/orders",
          },
          replace: true,
        });
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorValidation = EditOrderValidation(
      order.name,
      order.qty,
      order.price,
    );

    setErrors(errorValidation);

    if (Object.keys(errorValidation).length > 0) {
      return;
    }
    const updatedOrder = {
      name: order.name,
      qty: Number(order.qty),
      price: Number(order.price),
      mode: order.mode,
    };

    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/order/${id}`, updatedOrder, {
        withCredentials: true,
      });
      alert("Order Updated");
      navigate("/orders");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Something went wrong while updating the order";

      navigate("/error", {
        state: {
          message,
          redirectTo: "/orders",
        },
        replace: true,
      });
    }
  };
  return (
    <div>
      <TopBar />
      <div className="parent">
        <form onSubmit={handleSubmit} className="edit-container">
          <fieldset>
            <legend>Edit Your Order</legend>

            <label htmlFor="name">Stock Name</label>
            <input
              id="name"
              type="text"
              value={order.name}
              placeholder="Stock Name"
              onChange={(e) => setOrder({ ...order, name: e.target.value })}
              className={errors.stockName ? "input-error" : ""}
            />
            {errors.stockName && (
              <span className="error-message">{errors.stockName}</span>
            )}

            <label>Quantity</label>
            <input
              type="number"
              value={order.qty}
              onChange={(e) => setOrder({ ...order, qty: e.target.value })}
              placeholder="2"
              className={errors.qty ? "input-error" : ""}
            />
            {errors.qty && <span className="error-message">{errors.qty}</span>}

            <label htmlFor="price">Price</label>
            <input
              id="price"
              type="number"
              value={order.price}
              onChange={(e) => setOrder({ ...order, price: e.target.value })}
              placeholder="200.22"
              className={errors.price ? "input-error" : ""}
            />
            {errors.price && <p className="error-message">{errors.price}</p>}

            <div className="radio-group">
              <label htmlFor="">Mode</label>
              <label>
                <input
                  type="radio"
                  value="BUY"
                  checked={order.mode === "BUY"}
                  onChange={(e) => setOrder({ ...order, mode: e.target.value })}
                />
                Buy
              </label>

              <label>
                <input
                  type="radio"
                  value="SELL"
                  checked={order.mode === "SELL"}
                  onChange={(e) => setOrder({ ...order, mode: e.target.value })}
                />
                Sell
              </label>
            </div>

            <button type="submit">Save Changes</button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}

export default EditOrder;
