import React from "react";
import "./OpenAccount.css";

function OpenAccount() {
  return (
    <div className="container text-center p-5">
      <div className="row">
        <div className="col">
        <h1 className="fs-4 mb-4">Open a Zerodha account</h1>
        <p className=" mb-4 text-muted">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades. Sign up for free
        </p>
        <button  className="btn btn-primary  fs-5  px-3" type="button">Sing up for free</button>
        </div>
        
      </div>
    </div>
  );
}

export default OpenAccount;
