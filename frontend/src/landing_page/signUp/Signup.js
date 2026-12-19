import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/signup",
        formData,
        {
          withCredentials: true,
        },
      );

      const data = await response.data;
      setMessage(data.message);

      if (response.status === 200 || response.status == 201) {
        console.log("Signup successfully:", data.user);
        setFormData({
          username: "",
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
    <div className="container p-5 " style={{ width: "40%" }}>
      <div className="">
        <h3 className="mb-4">You can SignUp form here!</h3>
        <form>
          <div class="mb-3">
            <label htmlFor="username" class="form-label">
              Username
            </label>
            <input
              type="name"
              class="form-control"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">
              Email address
            </label>
            <input
              type="email"
              class="form-control"
              id="email"
              aria-describedby="emailHelp"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <div id="emailHelp" class="form-text">
              We'll never share your email with anyone else.
            </div>
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">
              Password
            </label>
            <input
              type="password"
              class="form-control"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" class="btn btn-primary" onClick={handleSubmit}>
            {loading ? "Signing up..." : "Signup"}
          </button>

          {message && <p className="mt-3">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Signup;
