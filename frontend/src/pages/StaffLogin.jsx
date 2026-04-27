import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const StaffLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    try {
      const baseURL =
        process.env.REACT_APP_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${baseURL}/staff/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Login failed. Please check your credentials.");
      }

      const data = await response.json();
      console.log("Login successful:", data);

      // Store token and user info
      localStorage.setItem("staffToken", data.token);
      localStorage.setItem("staffEmail", data.email);
      localStorage.setItem("staffName", data.name);
      localStorage.setItem("staffRole", data.role);

      // Redirect to home or dashboard
      navigate("/staff/home");
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="staff-login-page d-flex align-items-center justify-content-center"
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
                <p className="text-muted">Staff Login Portal</p>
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

                <div className="mb-4">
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
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-lg w-100 fw-bold rounded-pill mb-3"
                  style={{
                    backgroundColor: "#457B9D",
                    borderColor: "#457B9D",
                    color: "#fff",
                  }}
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>

                <div className="text-center">
                  <p className="text-muted mb-0">
                    Don't have an account?{" "}
                    <Link
                      to="/staff/signup"
                      className="text-decoration-none fw-bold"
                      style={{ color: "#F4A261" }}
                    >
                      Sign Up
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

export default StaffLogin;
