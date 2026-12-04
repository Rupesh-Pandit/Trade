import React from "react";

function Pricing() {
  return (
    <div className="container px-5 pb-5">
      <div className="row p-5">
        <div className="col-5 ">
          <h1 className="mb-4 fs-3">Unbeatable pricing</h1>
          <p className="">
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
              <h2 className="mb-4">₹0</h2>
              <p className="">
                Free equity delivery and direct mutual funds
              </p>
            </div>
            <div className="col-6 px-4 py-3 border">
              <h2 className="mb-4">₹20</h2>
              <p className="">Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
