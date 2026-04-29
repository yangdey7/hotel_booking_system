"use client";

import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="hero-section py-5 mb-5"
      style={{ backgroundColor: "#F1FAEE" }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="display-4 fw-bold mb-3" style={{ color: "#1D3557" }}>
              Forget Busy Work,
              <br />
              Start Next Vacation
            </h1>
            <p className="lead mb-4" style={{ color: "#1A1A1A", opacity: 0.8 }}>
              We provide what you need to enjoy your holiday with family. Time
              to make another memorable moment.
            </p>
            <button
              className="btn btn-lg px-5 rounded-0"
              style={{
                backgroundColor: "#F4A261",
                borderColor: "#F4A261",
                color: "#fff",
                fontWeight: "bold",
              }}
              onClick={() => navigate("/rooms")}
            >
              Show More
            </button>
          </div>
          <div className="col-lg-6">
            <div className="hero-image-container">
              <img
                src="/images/HeroBanner.jpg"
                alt="Luxury hotel room"
                className="img-fluid rounded-0"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
