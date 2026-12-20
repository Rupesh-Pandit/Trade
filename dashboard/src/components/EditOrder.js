import React from 'react'
import { useState, useEffect } from 'react';
import "./editOrder.css";
import { useParams , useNavigate} from 'react-router-dom';
import axios from 'axios';


function EditOrder() {
  const navigate = useNavigate();
    const {id} = useParams();
    const [order, setOrder] = useState({
        name:"",
        qty:"",
        price:"",
        mode:"",
    });
  useEffect(()=>{
    axios.get(`http://localhost:8080/order/${id}`)
    .then((res)=>{
      setOrder(res.data);
    })
    .catch((err)=>{
      console.log(err);
    });
  }, [id]);

    const handleSubmit =(e)=>{
      e.preventDefault();
      try{
       axios.put(`http://localhost:8080/order/${id}`, order);

       alert("Order Updated");
       navigate("/orders");
      }  catch(err){
        console.log(err);
      }
    }
    return ( 
       <div className="container">
        <form onSubmit={handleSubmit}>
  <fieldset>
    <legend>Edit Your Order</legend>

    <label htmlFor="name">Stock Name</label>
    <input
      id="name"
      type="text"
      value={order.name}
      placeholder="Stock Name"
      onChange={(e) =>
        setOrder({ ...order, name: e.target.value })
      }
    />

    <label>Quantity</label>
    <input
      type="number"
      value={order.qty}
      onChange={(e) =>
        setOrder({ ...order, qty: e.target.value })
      }
      placeholder='2'
    />

    <label htmlFor="price">Price</label>
    <input
      id="price"
      type="number"
      value={order.price}
      onChange={(e) =>
        setOrder({ ...order, price: e.target.value })
      }
      placeholder='200.22'
    />

    <div className="radio-group">
        <label htmlFor="">Mode</label>
      <label>
        <input
          type="radio"
          value="BUY"
          checked={order.mode === "BUY"}
          onChange={(e) =>
            setOrder({ ...order, mode: e.target.value })
          }
        />
        Buy
      </label>

      <label>
        <input
          type="radio"
          value="SELL"
          checked={order.mode === "SELL"}
          onChange={(e) =>
            setOrder({ ...order, mode: e.target.value })
          }
        />
        Sell
      </label>
    </div>

    <button type='submit'>Save Changes</button>
  </fieldset>
  </form>
</div>
     );
}

export default EditOrder;