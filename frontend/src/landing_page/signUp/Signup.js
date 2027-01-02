import React, { useState } from "react";
import axios from "axios";
import validateForm from "./ValidateForm";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/signup`,
        formData,
        {
          withCredentials: true,
        },
      );

      const data = await response.data;
      setMessage(data.message);

      if (response.status === 200 || response.status === 201) {
        console.log("Signup successfully:", data.user);
        setFormData({
          username: "",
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
    <div className="container p-5 " style={{ width: "40%" }}>
      <div className="">
        <h3 className="mb-4">You can SignUp form here!</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div class="mb-3">
            <label htmlFor="username" class="form-label">
              Username
            </label>
            <input
              type="text"
              class={`form-control ${errors.username ? "is-invalid" : ""}`}
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.username}</div>
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">
              Email address
            </label>
            <input
              type="email"
              class={`form-control ${errors.email ? "is-invalid" : ""}`}
              id="email"
              aria-describedby="emailHelp"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <div className="invalid-feedback">{errors.email}</div>
            <div id="emailHelp" class="form-text">
              We'll never share your email with anyone else.
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>

            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div className="invalid-feedback">{errors.password}</div>
          </div>

          <button type="submit" class="btn btn-primary">
            {loading ? "Signing up..." : "Signup"}
          </button>

          {message && <p className="mt-3">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Signup;
