import React from "react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Order.css";

const Orders = () => {
  const navigate = useNavigate();
  const [allOrderPlaced, setAllOrderPlaced] = useState([]);

  const cancelOrder = async (id) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/orders/${id}`, {
        withCredentials: true,
      });
      setAllOrderPlaced(allOrderPlaced.filter((order) => order._id !== id));
    } catch (err) {
      const message = err.response?.data?.message || "Order cound't delete";

      navigate("/error", {
        state: { message, redirectTo: "/orders" },
        replace: true,
      });
    }
  };

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/orderPlaced`, {
        withCredentials: true,
      })
      .then((res) => {
        console.log(res.data);
        setAllOrderPlaced(res.data);
      })
      .catch((err) => {
        const message = err.response?.data?.message || "Something went wrong";

        navigate("/error", {
          state: {
            message,
            redirectTo: "/orders",
          },
          replace: true,
        });
      });
  }, [navigate]);

  return (
    <div className="orders">
      {allOrderPlaced.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders today</p>

          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      ) : (
        <table className="Allorder-table">
          <caption>Orders ({allOrderPlaced.length})</caption>
          <thead>
            <tr>
              <th>Name</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Mode</th>
              <th>Cancel Order</th>
              <th>Edit</th>
            </tr>
          </thead>

          <tbody>
            {allOrderPlaced.map((order, index) => (
              <tr key={index} className="tableRow">
                <td>{order.name}</td>
                <td>{order.qty}</td>
                <td>{order.price}</td>
                <td style={{ color: order.mode === "BUY" ? "green" : "red" }}>
                  {order.mode}
                </td>
                <td>
                  <button
                    className="cancel-btn"
                    onClick={() => cancelOrder(order._id)}
                  >
                    Cancel
                  </button>
                </td>
                <td>
                  <Link to={`/edit/${order._id}`}>
                    <button className="edit-btn">Edit</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;
