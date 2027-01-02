import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { registerErrorNavigation } from "../api/errorHandler";

function ErrorNavigation() {
  const navigate = useNavigate();

  useEffect(() => {
    return registerErrorNavigation(navigate);
  }, [navigate]);

  return null;
}

export default ErrorNavigation;