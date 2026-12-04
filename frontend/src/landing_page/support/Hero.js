import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <div className="pb-3 px-5 mb-5" style={{backgroundColor:"rgb(247 245 245)"}}>
      <div className="row px-5 pt-5">
        <div className="hero">
          <a href="" style={{textDecoration:"none"}}><h1 className="fs-1">Support Portal</h1></a> 
          <button type="button" className="btn-primary btn btn-solid btn-styled px-3"> My ticket
          </button>
         </div>
         
      </div>
      <div className="search-box mx-5 mb-3">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="Eg: How do I open my account, How do I activate F&O..." />
      </div>
    </div>
  );
}

export default Hero;
