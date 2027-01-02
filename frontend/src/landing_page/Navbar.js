import React from "react";
import "./Navbar.css";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom fixed-top "
      style={{ backgroundColor: "white" }}
    >
      <div class="container">
        <Link className="navbar-brand   " to={`${process.env.FRONTEND_URL}`}>
          <img
            src="media/images/logo.svg"
            alt="Logo"
            style={{ width: "22%", marginLeft: "7rem" }}
          />
        </Link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        ></button>
        <div
          class="collapse navbar-collapse"
          id="navbarSupportedContent "
          style={{ marginRight: "4rem" }}
        >
          <form action="" className="container " role="search">
            <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link
                  class="nav-link "
                  aria-current="page"
                  to={`${process.env.FRONTEND_URL}/signup`}
                >
                  SignUp
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to={`${process.env.FRONTEND_URL}/about`}>
                  About
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link " to={`${process.env.FRONTEND_URL}/product`}>
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  class="nav-link "
                  to={`${process.env.FRONTEND_URL}/pricing`}
                  role="button"
                >
                  Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  class="nav-link "
                  to={`${process.env.FRONTEND_URL}/support`}
                  role="button"
                >
                  Support
                </Link>
              </li>

              <li className="nav-item ">
                <Link className="nav-link" to={`${process.env.FRONTEND_URL}/login`}>
                  <FaBars size={20} />
                </Link>
              </li>
            </ul>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
