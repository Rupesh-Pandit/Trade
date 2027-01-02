import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const navigate = useNavigate();
  const [allHoldings, setAllHolding] = useState([]);

  useEffect(() => {
   
    axios
      .get(`${process.env.REACT_APP_API_URL}/allHoldings`, { withCredentials: true })
      .then((res) => {
        console.log(res.data);
        setAllHolding(res.data);
      })
      
      .catch((err) => {
        const message =
          err.response?.data?.message ||
          "Something went wrong while fetching the order";
        navigate("/error", {
          state: {
            message,
            redirectTo: "/holdings",
          },
          replace: true,
        });
      });
  }, []);

  const labels = allHoldings.map((subArray)=> subArray["name"]);

  const data = {
    labels,
    datasets:[
      {
        label:"Stock Price",
        data:allHoldings.map((stock)=> stock.price),
        backgroundColor:"rgba(255,99, 132, 0.5)",
      },
    ],
  };

  const totalCurrVal = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0,
  );

  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0,
  );
  const totalInvst = totalInvestment.toFixed(2);
  const [totalInvstDexc, totalInvstFra] = totalInvst.split(".");

  const totalPnL = totalCurrVal - totalInvestment;
  const formattedValue = totalCurrVal.toFixed(2);

  const pnlPercent = (totalPnL / totalInvestment) * 100;

  const [wholePart, decimalPart] = formattedValue.split(".");

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const currValue = stock.price * stock.qty;

              const isProfit = currValue - stock.avg * stock.qty >= 0.0;
              const profitClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index} className="">
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{currValue.toFixed(2)}</td>
                  <td className={profitClass}>
                    {(currValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={profitClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {totalInvstDexc}.<span>{totalInvstFra}</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {wholePart}.<span>{decimalPart}</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>
            {totalPnL.toFixed(2)} ({pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data}/>
    </>
  );
};

export default Holdings;
