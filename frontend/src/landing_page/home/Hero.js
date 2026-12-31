import React from "react";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">

        <img src="media/images/homeHero.png" alt="Hero-Images" className="mb-5 mx-auto" style={{width:"65%"}}/>

      <h1 className="mb-3 fs-3">Invest in everything</h1>

      <p className="mb-5 fs-5" >Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>

      <button className ="p-2 btn  fs-5 btn-primary" style={{width:"16%", margin:"0 auto",}}>Sign Up for free</button>

      </div>
    </div>
  );
}

export default Hero;
