import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#f8f7f7" }}>
      <div className=" m-5 px-5">
        <div className="row m-5 p-5">
          <div className="col-3 me-4">
            <img
              src="media/images/logo.svg"
              style={{ width: "50%" }}
              alt="footer-logo"
              className="mb-4"
            />
            <p style={{ fontSize: "0.7rem" }}>
              © 2010 - 2026, Zerodha Broking Ltd. All rights reserved.</p>

            <div className="row mb-4  ">
              <i
                class="fa-brands fa-x-twitter  d-inline-block me-2 "
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              ></i>
              <i
                class="fa-brands fa-square-facebook  me-2"
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              >
             
              </i>
              <i
                class="fa-brands fa-instagram   me-2 fs-1.5"
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              ></i>
              <i
                class="fa-brands fa-linkedin-in"
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              ></i>
            </div>

            <hr className="mb-4" />
            <div className="row mb-4">
              <i
                class="fa-brands fa-youtube d-inline-block me-2"
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              ></i>
              <i
                class="fa-brands fa-whatsapp  d-inline-block me-2"
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              ></i>
              <i
                class="fa-brands fa-telegram  d-inline-block me-2"
                style={{ color: "#75685B", fontSize: "1.35rem" }}
              ></i>
            </div>
            <div className="row">
              <img
                src="media\images\googlePlayBadge.svg"
                alt="google-play"
                style={{ width: "43%" }}
              />
              <img
                src="media\images\appstoreBadge.svg"
                alt="app-store"
                style={{ width: "43%" }}
              />
            </div>
          </div>
          <div className="col-2 link mx-2" style={{ fontSize: "0.9rem" }}>
            <h5>Account</h5>
            <br />
            <a href="#">Open demat account</a>
            <br />
            <br />
            <a href="#">Minor demat account</a>
            <br />
            <br />
            <a href="#">NRI demat account</a>
            <br />
            <br />
            <a href="#">HUF demat account</a>
            <br />
            <br />
            <a href="#">Commodity</a>
            <br />
            <br />
            <a href="#">Dematerialisation</a>
            <br />
            <br />
            <a href="#">Fund transfer</a>
            <br />
            <br />
          </div>
          <div className="col-2 link mx-2" style={{ fontSize: "0.9rem" }}>
            <h5>Support</h5>
            <br />
            <a href="#">Contact us</a>
            <br />
            <br />
            <a href="#">Support portal</a>
            <br />
            <br />
            <a href="#">How to file a complaint?</a>
            <br />
            <br />
            <a href="#">Status of your complaints</a>
            <br />
            <br />
            <a href="#">Bulletin</a>
            <br />
            <br />
            <a href="#">Circular</a>
            <br />
            <br />
            <a href="#">Z-Connect blog</a>
            <br />
            <br />
          </div>
          <div className="col-2 link mx-2" style={{ fontSize: "0.9rem" }}>
            <h5>About</h5>
            <br />
            <a href="#">About</a>
            <br />
            <br />
            <a href="#">Philosophy</a>
            <br />
            <br />
            <a href="#">Press & media</a>
            <br />
            <br />
            <a href="#">Careers</a>
            <br />
            <br />
            <a href="#">Zerodha Cares (CSR)</a>
            <br />
            <br />
            <a href="#">Zerodha.tech</a>
            <br />
            <br />
            <a href="#">Open source</a>
            <br />
            <br />
          </div>
          <div className="col-2 link mx-2" style={{ fontSize: "0.9rem" }}>
            <h5>Quick links</h5>
            <br />
            <a href="#">Upcoming IPOs</a>
            <br />
            <br />
            <a href="#">Brokerage charges</a>
            <br />
            <br />
            <a href="#">Market holidays</a>
            <br />
            <br />
            <a href="#">Economic calendar</a>
            <br />
            <br />
            <a href="#">Calculators</a>
            <br />
            <br />
            <a href="#">Markets</a>
            <br />
            <br />
            <a href="#">Sectors</a>
            <br />
            <br />
          </div>
        </div>
        <div
          className="row  px-5 mb-3 text-small text-muted"
          style={{ fontSize: "0.7rem", lineHeight: "2" }}
        >
          <p>
            Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Limited – SEBI Registration no.:
            IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address:
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on
            SCORES portal & SMARTODR. Mandatory details for filing complaints on
            SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors. KYC is one time exercise while
            dealing in securities markets - once KYC is done through a SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not
            undergo the same process again when you approach another
            intermediary." Dear Investor, if you are subscribing to an IPO,
            there is no need to issue a cheque. Please write the Bank account
            number and sign the IPO application form to authorize your bank to
            make payment in case of allotment. In case of non allotment the
            funds will remain in your bank account. As a business we don't give
            stock tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and
            offering such services, please create a ticket here.
          </p>

          <p>
            *Customers availing insurance advisory services offered by Ditto
            (Tacterial Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>

          <p>
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Zerodha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely as a
            distributor for these products. Any disputes arising with respect to
            such distribution activity will not have access to SEBI SCORES/ODR,
            Exchange Investor Grievance Redressal Forum, or Arbitration
            mechanism. Fixed deposits are regulated by the Reserve Bank of India
            (RBI).
          </p>
        </div>
        <div
          className="d-flex justify-content-center align-items-center flex-nowrap gap-4 text-center px-5  link"
          style={{ fontSize: "0.9rem" }}
        >
          <a href="#">NSE</a>
          <a href="#">BSE</a>
          <a href="#">MCX</a>
          <a href="#">MSEI</a>
          <a href="#">Terms & conditions</a>
          <a href="#">Policies & procedure</a>
          <a href="#">Privacy policy</a>
          <a href="#">Disclosure </a>
          <a href="#">For investor's attention</a>
          <a href="#">Investor charter</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
