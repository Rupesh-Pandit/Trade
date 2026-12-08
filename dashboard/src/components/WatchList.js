import React, { useState } from "react";
import { Tooltip, Grow } from "@mui/material";
import { BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz } from "@mui/icons-material";

import { watchlist } from "../data/data.js";

const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => (
          <WatchListItem stock={stock} key={index} />
        ))}
      </ul>
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, index }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          <span>
            {stock.isDown ? (
              <KeyboardArrowDown className="down" />
            ) : (
              <KeyboardArrowUp className="up" />
            )}
          </span>
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions index={index}/>}
    </li>
  );
};

const WatchListActions = ({ index }) => {
  return (

    <span className="actions " key={index}>
      <Tooltip 
        title="Buy (B)" 
        placement="top" 
        arrow 
        TransitionComponent={Grow}>
        <button className="buy">Buy</button>
      </Tooltip>

      <Tooltip 
        title="Sell (S)" 
        placement="top" 
        arrow 
        TransitionComponent={Grow}>
        <button className="sell ">Sell</button>
      </Tooltip>
      
      <Tooltip 
        title="Analytics (A)" 
        placement="top" 
        arrow 
        TransitionComponent={Grow}>
          <button className="action">
            <BarChartOutlined className="icon"/>
          </button>
      </Tooltip>

      <Tooltip 
        title="Analytics (A)" 
        placement="top" 
        arrow 
        TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon"/>
          </button>
      </Tooltip>
      
      

    </span>
  );
};
