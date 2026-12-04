import React, { useState } from "react";
import "./Table.css";
import Equity from "./Equity";
import UsEquity from "./UsEquity";
import Currency from "./Currency";
import Commodity from "./Commodity";

function Table() {
  const [active, setActive] = useState("equity");
  const tabs = ["equity", "currency", "commodity", "usequity"];

  let handleFun = (str) => {
    setActive(str);
  };

  return (
    <div className="container px-5 ">
      <div className="gap-5 d-flex fs-4 border-bottom px-5">
        
          <a
            href=""
            className={`px-3 ${active === "equity" ? "active-tab" : ""}`}
            style={{ textDecoration: "none" }}
            onClick={(e) => {
              e.preventDefault();
              handleFun("equity");
            }}
          >
            Equity
          </a>
          <a
            href=""
            className={`px-3 ${active === "currency" ? "active-tab" : ""}`}
            style={{ textDecoration: "none" }}
            onClick={(e) => {
              e.preventDefault();
              handleFun("currency");
            }}
          >
            Currency
          </a>
          <a
            href=""
            className={`px-3 ${active === "commodity" ? "active-tab" : ""}`}
            style={{ textDecoration: "none" }}
            onClick={(e) => {
              e.preventDefault();
              handleFun("commodity");
            }}
          >
            Commodity
          </a>
          <a
            href=""
            className={`px-3 ${active === "usequity" ? "active-tab" : ""}`}
            style={{ textDecoration: "none" }}
            onClick={(e) => {
              e.preventDefault();
              handleFun("usequity");
            }}
          >
            Us Equity
          </a>
        
      </div>
      <div>
        {active == "equity" && <Equity />}
        {active == "currency" && <Currency />}
        {active == "commodity" && <Commodity />}
        {active == "usequity" && <UsEquity />}
      </div>
    </div>
  );
}

export default Table;
