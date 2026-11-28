import React from "react";
import "./OpenAccount.css";

function OpenAccount() {
  return (
    <div className="container text-center p-5">
      <div className="row">
        <div className="col">
        <h1 className="fs-2 mb-5">Open a Zerodha account</h1>
        <p className="fs-4 mb-5 ">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades. Sign up for free
        </p>
        <button  className="btn btn-primary  fs-4 px-5" type="button">Sing up for free</button>
        </div>
        
      </div>
    </div>
  );
}

export default OpenAccount;
