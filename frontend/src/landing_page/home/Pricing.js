import React from "react";

function Pricing() {
  return (
    <div className="container p-5">
      <div className="row ">
        <div className="col-5 ">
          <h1 className="mb-5 fs-2">Unbeatable pricing</h1>
          <p className="fs-5">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }} className="fs-5">
            See Pricing &nbsp;<i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
        <div className="col-2"></div>
        <div className="col-5">
          <div className="row text-center">
            <div className="col-6 px-4 py-3 border">
              <h1 className="mb-4">₹0</h1>
              <p className="fs-5">
                Free equity delivery and direct mutual funds
              </p>
            </div>
            <div className="col-6 px-4 py-3 border">
              <h1 className="mb-4">₹20</h1>
              <p className="fs-5">Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
