import axios from "axios";
import React, { useState } from "react";
import LoginValidation from "./LoginValidation"

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});


  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]:"",
    })
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

     const validationErrors = LoginValidation(user);

     setErrors(validationErrors)

     if(Object.keys(validationErrors).length>0)
      return;

    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        user,
        {
          withCredentials: true,
        },
      );

      const data = res.data;

      setMessage(data.message);
      console.log("Status" + res.status);
      if (res.status === 201 || res.status === 200) {
        console.log("Logged in successfully");

        setUser({
          email: "",
          password: "",
        });
         window.location.href = `${process.env.REACT_APP_DASHBOARD_URL}`;
      }
    } catch (err) {
      console.log(err);
      setMessage(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container p-5" style={{ width: "40%" }}>
      <h3>You can Login from here!</h3>

      <form onSubmit={handleSubmit} noValidate>
        <div class="mb-3">
          <label for="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            id="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div class="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            id="password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
        <div className="invalid-feedback">{errors.password}</div>
        </div>

        <button type="submit" className="btn btn-primary">
          {loading ? "loading..." : "login"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
