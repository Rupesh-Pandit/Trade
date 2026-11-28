import React from "react";

function Team() {
  return (
    <div className="container p-5">
      <div className="row text-center mb-5">
        <h1 className="fs-3">People</h1>
      </div>

      <div className="row">
        <div className="col-4  text-center">
          <img
            src="\media\images\nithinKamath.jpg"
            alt=""
            className="mb-3"
            style={{
              border: "2px solid black",
              borderRadius: "18rem",
              height: "60%",
            }}
          />
          <p className="fs-4">Nithin Kamath</p>
          <p className="fs-4">Founder, CEO</p>
        </div>
        <div className="col-8 p-4 lh-lg ml-2" style={{ fontSize: "1.35rem", color: " #424242" }}>
          <p>
            {" "}
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking
            industry.{" "}
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).{" "}
          </p>

          <p>Playing basketball is his zen. </p>

          <p>
            Connect on
            <a href="#" style={{ textDecoration: "none" }}>
              {" "}
              Homepage
            </a>{" "}
            /{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              TradingQnA{" "}
            </a>
            /{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Twitter
            </a>{" "}
          </p>
        </div>
      </div>

      

    <div className="row text-center mb-5">
        <h1 className="fs-3">People</h1>
      </div>

      <div className="row">
        <div className="col-8 p-4 lh-lg ml-2" style={{ fontSize: "1.35rem", color: " #424242" }}>
          <p>
            {" "}
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking
            industry.{" "}
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).{" "}
          </p>

          <p>Playing basketball is his zen. </p>

          <p>
            Connect on
            <a href="#" style={{ textDecoration: "none" }}>
              {" "}
              Homepage
            </a>{" "}
            /{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              TradingQnA{" "}
            </a>
            /{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              Twitter
            </a>{" "}
          </p>
        </div>
        <div className="col-4 text-center">
          <img
            src="\media\images\nithinKamath.jpg"
            alt=""
            className="mb-4"
            style={{
              border: "2px solid black",
              borderRadius: "18rem",
              height: "60%",
            }}
          />
          <p className="fs-4">Nithin Kamath</p>
          <p className="fs-4">Founder, CEO</p>
        </div>
        
      </div>



    </div>
  );
}

export default Team;
