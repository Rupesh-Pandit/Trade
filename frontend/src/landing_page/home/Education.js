import React from "react";

function Education() {
  return (
    <div className="container p-5 mb-5">
      <div className="row ">
        <div className="col-6">
            <img src="media/images/education.svg"/>
        </div>
        <div className="col-6">
          <h1 className="fs-2 mb-5">Free and open market education</h1>

          <p className="fs-5 mb-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a
            href=""
            style={{ textDecoration: "none" }}
            className="fs-5 mb-5 d-inline-block"
          >
            Versity &nbsp;<i className="fa-solid fa-arrow-right-long"></i>
          </a>

          <p className="fs-5 mb-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>

          <a href="" style={{ textDecoration: "none" }} className="fs-5">
            TradingQ&A &nbsp;<i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
