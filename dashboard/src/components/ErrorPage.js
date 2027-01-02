import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TopBar from "./TopBar";

const ErrorPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const message = location.state?.message || "Somethng went wrong";

  const redirectTo = location.state?.redirectTo ||"/";

  return (
    <div>
      <TopBar />

      <div style={{ textAlign: "center", marginTop: "5rem" }}>
        <h1 style={{ color: "red" }}>Error!</h1>

        <p style={{color:"red"}}>{message}</p>

        <button style={{borderRadius:"0.5rem", padding:"0.5rem",border:"none", color:"white", background:"blue"}} onClick={() => navigate(redirectTo)}>Go Back</button>
      </div>
    </div>
  );
};

export default ErrorPage;
