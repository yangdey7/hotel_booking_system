"use client";

import { useState } from "react";
import { authService } from "../services/AuthService";

const AuthModal = ({ show, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let response;
      if (isLogin) {
        response = await authService.login(formData.email, formData.password);
      } else {
        response = await authService.register(
          formData.name,
          formData.email,
          formData.password
        );
      }

      if (response.token) {
        onAuthSuccess(response);
        onClose();
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError("");
    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  if (!show) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 9999 }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content rounded-4 shadow-lg">
          <div className="modal-header border-0 pb-0 p-5">
            <h5 className="modal-title fw-bold" style={{ color: "#1D3557" }}>
              {isLogin ? "Staff Login" : "Staff Registration"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body pt-4 p-5">
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="mb-4">
                  <label
                    className="form-label fw-bold"
                    style={{ color: "#1D3557" }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control py-3"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              )}
              <div className="mb-4">
                <label
                  className="form-label fw-bold"
                  style={{ color: "#1D3557" }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control py-3"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  className="form-label fw-bold"
                  style={{ color: "#1D3557" }}
                >
                  Password
                </label>
                <input
                  type="password"
                  className="form-control py-3"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  minLength="6"
                />
              </div>
              <button
                type="submit"
                className="btn btn-lg w-100 fw-bold rounded-pill mb-4 py-3"
                style={{
                  backgroundColor: "#457B9D",
                  borderColor: "#457B9D",
                  color: "#fff",
                }}
                disabled={loading}
              >
                {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
              </button>
            </form>
            <div className="text-center">
              <p className="text-muted mb-0">
                {isLogin
                  ? "Don't have an account? "
                  : "Already have an account? "}
                <button
                  type="button"
                  className="btn btn-link text-decoration-none p-0"
                  style={{ color: "#F4A261" }}
                  onClick={toggleMode}
                >
                  {isLogin ? "Sign Up" : "Login"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
