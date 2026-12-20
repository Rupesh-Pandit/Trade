import axios from "axios";
import React, { useState } from "react";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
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
        window.location.href = "http://localhost:3001";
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

      <form onSubmit={handleSubmit}>
        <div class="mb-3">
          <label for="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </div>
        <div class="mb-3">
          <label for="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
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
