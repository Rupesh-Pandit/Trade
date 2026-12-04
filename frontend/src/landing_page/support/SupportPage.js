import React from "react";
import Hero from "./Hero";
import CreateDropDown from "./CreateDropDown";
import "./support.css";

function SupportPage() {
  return (
    <div>
      <Hero />
      <div className="container">

      
      <div className="row">
        <div className="col-8">

        <CreateDropDown
          id="openingAccount"
          heading="Account Opening"
          l1="Resident individual"
          l2="Minor"
          l3="Non Resident Indian (NRI)"
          l4="Company, Partnership, HUF and LLP"
          l5="Glossary"
          l6=""
        />
        <CreateDropDown
          id="profile"
          heading="Your Zerodha Account"
          l1="Your Profile"
          l2="Account modificationr"
          l3="Client Master Report (CMR) and Depository Participant (DP)"
          l4="Nomination"
          l5="Transfer and conversion of securities"
        />

        <CreateDropDown
          id="kite"
          heading="Kite"
          l1="IPO"
          l2="Trading FAQs"
          l3="Margin Trading Facility (MTF) and Margins"
          l4="Charts and orders"
          l5="Alerts and Nudges"
          l6="General"
        />

        <CreateDropDown
          id="funds"
          heading="Funds"
          l1="Add money"
          l2="Withdraw money"
          l3="Add bank accounts"
          l4="eMandates"
        />
        <CreateDropDown
          id="console"
          heading="Console"
          l1="Portfolio"
          l2="Corporate actions"
          l3="Funds statement"
          l4="Reports"
          l5="Profile"
          l6="Segments"
        />

        <CreateDropDown
          id="coin"
          heading="Coin"
          l1="Mutual funds"
          l2="National Pension Scheme (NPS)"
          l3="Fixed Deposit (FD)"
          l4="Features on Coin"
          l5="Payments and Orders"
          l6="General"
        />
        </div>
        <div className="col-4 px-5 py-3 ">
            <div className=" lh-lg px-4 mb-3 " style={{backgroundColor:"#FFF4E5", borderLeft:"0.5rem solid orange", }}>
              <ul>
                <li><a href="">Rights Entitlements listing in December 2026</a></li>
                <li><a href="">Latest Intraday leverages and Square-off timings</a></li>
              </ul>
            </div>

            <div className="linka border">
              
              <div className="" style={{backgroundColor:"#f3f3f3"}}><a style={{color:"black"}} href="">&nbsp;&nbsp;Quick links</a></div>
                <div><a href="">1. Track account opening</a></div>
                <div><a href="">2. Track segment activation</a></div>
                <div><a href="">3. Intraday margins</a></div>
                <div><a href="">4. Kite user manual</a></div>
                <div><a href="">5. Learn how to create a ticket</a></div>
            </div>
        </div>

      </div>
      </div>
    </div>
  );
}

export default SupportPage;
