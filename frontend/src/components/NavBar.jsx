"use client";

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthModal from "./AuthModal";
import { authService } from "../services/AuthService";
import { FaHotel } from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [, setUser] = useState(authService.getCurrentUser());

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light py-3 shadow-sm">
        <div className="container">
          <Link
            className="navbar-brand fw-bold d-flex align-items-center gap-2"
            to="/"
            style={{ color: "#1D3557", fontSize: "1.2rem" }}
          >
            <span
              className="d-inline-flex align-items-center justify-content-center"
              style={{
                width: "34px",
                height: "34px",
                backgroundColor: "#1D3557",
                color: "#fff",
              }}
              aria-hidden="true"
            >
              <FaHotel size={18} />
            </span>
            <span>Hotel Booking System</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link
                  className={`nav-link ${
                    location.pathname === "/" ? "fw-bold" : ""
                  }`}
                  to="/"
                  style={{ color: "#1A1A1A" }}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${
                    location.pathname === "/rooms" ? "fw-bold" : ""
                  }`}
                  to="/rooms"
                  style={{ color: "#1A1A1A" }}
                >
                  Rooms
                </Link>
              </li>
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <Link
                  className="btn px-4"
                  to="/login"
                  style={{
                    backgroundColor: "#457B9D",
                    borderColor: "#457B9D",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                >
                  Staff Login
                </Link>
              </li>
              {/* <li className="nav-item ms-3">
                {user.token ? (
                  <div className="dropdown">
                    <button
                      className="btn btn-primary px-4 rounded-pill dropdown-toggle"
                      style={{
                        backgroundColor: "#457B9D",
                        borderColor: "#457B9D",
                        color: "#fff",
                      }}
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      {user.name || "User"}
                    </button>
                    <ul className="dropdown-menu">
                      <li>
                        <span className="dropdown-item-text">
                          <small className="text-muted">{user.email}</small>
                        </span>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <button
                          className="dropdown-item"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <button
                    className="btn btn-primary px-4 rounded-pill"
                    style={{
                      backgroundColor: "#457B9D",
                      borderColor: "#457B9D",
                      color: "#fff",
                    }}
                    onClick={() => setShowAuthModal(true)}
                  >
                    Login
                  </button>
                )}
              </li> */}
            </ul>
          </div>
        </div>
      </nav>

      <AuthModal
        show={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </>
  );
};

export default Navbar;
