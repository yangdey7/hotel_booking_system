"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const StaffSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const baseURL =
        process.env.REACT_APP_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${baseURL}/staff/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Registration failed");
      }

      const data = await response.json();
      console.log("[v0] Registration successful:", data);

      // Store token and user info
      localStorage.setItem("staffToken", data.token);
      localStorage.setItem("staffEmail", data.email);
      localStorage.setItem("staffName", data.name);
      localStorage.setItem("staffRole", data.role);

      // Redirect to home
      navigate("/staff/home");
    } catch (err) {
      console.error("[v0] Registration error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="staff-signup-page d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh", backgroundColor: "#F1FAEE" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card border-0 shadow-lg rounded-4 p-4">
              {/* Logo */}
              <div className="text-center mb-4">
                <Link to="/" className="text-decoration-none">
                  <h2 className="fw-bold" style={{ color: "#1D3557" }}>
                    HBS
                  </h2>
                </Link>
                <p className="text-muted">Staff Registration</p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label
                    className="form-label fw-bold"
                    style={{ color: "#1D3557" }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-bold"
                    style={{ color: "#1D3557" }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    name="email"
                    placeholder="staff@lankastay.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-bold"
                    style={{ color: "#1D3557" }}
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    name="password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength="6"
                  />
                  <small className="text-muted">Minimum 6 characters</small>
                </div>

                <div className="mb-4">
                  <label
                    className="form-label fw-bold"
                    style={{ color: "#1D3557" }}
                  >
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-lg w-100 fw-bold rounded-pill mb-3"
                  style={{
                    backgroundColor: "#F4A261",
                    borderColor: "#F4A261",
                    color: "#fff",
                  }}
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Sign Up"}
                </button>

                <div className="text-center">
                  <p className="text-muted mb-0">
                    Already have an account?{" "}
                    <Link
                      to="/staff/login"
                      className="text-decoration-none fw-bold"
                      style={{ color: "#457B9D" }}
                    >
                      Login
                    </Link>
                  </p>
                </div>
              </form>

              <hr className="my-4" />

              <div className="text-center">
                <Link
                  to="/"
                  className="btn btn-link text-decoration-none"
                  style={{ color: "#457B9D" }}
                >
                  ← Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffSignup;
