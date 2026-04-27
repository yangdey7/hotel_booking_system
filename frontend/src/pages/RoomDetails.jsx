"use client";

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import { RoomServiceFactory } from "../services/RoomServiceFactory";
import BookingModal from "../components/BookingModal";

// --- START: Image URL Helper Logic ---
// 1. Determine the base API host. Assumes API URL is like http://localhost:8000/api
const baseURL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";
const apiHost = baseURL.replace("/api", ""); // Extracts the host: e.g., http://localhost:8000

// 2. Helper function to ensure images load from the backend host
const getAbsoluteImageUrl = (path) => {
  if (!path) return "/placeholder.svg"; // Fallback placeholder
  if (path.startsWith("http")) return path; // Use absolute URL if it's already one
  return `${apiHost}${path}`; // Prepend the backend host (e.g., http://localhost:8000/uploads/...)
};
// --- END: Image URL Helper Logic ---

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  // MODIFICATION: State field changed to selectedServiceIds to store IDs
  const [bookingData, setBookingData] = useState({
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    checkIn: "",
    checkOut: "",
    selectedServiceIds: [], // <-- Stores service IDs
  });
  
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchRoomDetails = async () => {
      try {
        setLoading(true);
        const roomService = RoomServiceFactory.createRoomService();
        const roomDetails = await roomService.getRoomDetails(id);
        console.log("Room details fetched:", roomDetails);
        setRoom(roomDetails);
      } catch (err) {
        console.error("Error fetching room details:", err);
        setError("Failed to load room details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRoomDetails();
  }, [id]);

  const handleBookingChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  // MODIFICATION: Toggles the service ID in the selectedServiceIds array
  const handleServiceSelect = (service) => {
    setBookingData((prevData) => {
      const isSelected = prevData.selectedServiceIds.includes(service.id);
      return {
        ...prevData,
        selectedServiceIds: isSelected
          ? prevData.selectedServiceIds.filter((id) => id !== service.id)
          : [...prevData.selectedServiceIds, service.id],
      };
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);

    try {
      const baseURL =
        process.env.REACT_APP_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${baseURL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // MODIFICATION: Map frontend state to backend DTO structure
        body: JSON.stringify({
          guestName: bookingData.guestName,
          guestEmail: bookingData.guestEmail,
          guestPhone: bookingData.guestPhone,
          // Using CheckInDate and CheckOutDate as per the backend DTO/request body screenshot
          checkInDate: bookingData.checkIn, 
          checkOutDate: bookingData.checkOut, 
          roomId: room.roomID,
          // Send the array of service IDs under the key 'serviceIds'
          serviceIds: bookingData.selectedServiceIds, 
        }),
      });

      if (!response.ok) {
        throw new Error("Booking failed");
      }

      setBookingSuccess(true);
      setTimeout(() => {
        setShowBookingModal(false);
        setBookingSuccess(false);
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("Booking error:", err);
      alert("Failed to create booking. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div
          className="container py-5 text-center"
          style={{ minHeight: "60vh" }}
        >
          <div
            className="spinner-border"
            role="status"
            style={{ color: "#457B9D" }}
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3" style={{ color: "#1D3557" }}>
            Loading room details...
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !room) {
    return (
      <div>
        <Navbar />
        <div className="container py-5" style={{ minHeight: "60vh" }}>
          <div className="alert alert-warning text-center" role="alert">
            {error || "Room not found"}
          </div>
          <div className="text-center">
            <button
              className="btn btn-primary"
              style={{ backgroundColor: "#457B9D", borderColor: "#457B9D" }}
              onClick={() => navigate("/rooms")}
            >
              Back to Rooms
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const allImages = [];

  // Add all images from the images array
  if (room.images && Array.isArray(room.images) && room.images.length > 0) {
    allImages.push(...room.images);
  }

  // If no images array, use thumbnailImage
  if (allImages.length === 0 && room.thumbnailImage) {
    allImages.push(room.thumbnailImage);
  }

  return (
    <div className="room-details-page">
      <Navbar />

      <section className="py-5" style={{ backgroundColor: "#F1FAEE" }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <button
                  className="btn btn-link text-decoration-none p-0"
                  style={{ color: "#457B9D" }}
                  onClick={() => navigate("/")}
                >
                  Home
                </button>
              </li>
              <li className="breadcrumb-item">
                <button
                  className="btn btn-link text-decoration-none p-0"
                  style={{ color: "#457B9D" }}
                  onClick={() => navigate("/rooms")}
                >
                  Hotel Details
                </button>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {room.type}
              </li>
            </ol>
          </nav>

          {/* Title */}
          <div className="text-center mb-4">
            <h1 className="fw-bold mb-2" style={{ color: "#1D3557" }}>
              {room.type}
            </h1>
            <p className="text-muted">Room #{room.roomNumber}</p>
          </div>

          {allImages.length > 0 && (
            <div className="row g-3 mb-5">
              {/* Main large image */}
              <div className={allImages.length === 1 ? "col-12" : "col-lg-6"}>
                <img
                  src={getAbsoluteImageUrl(allImages[0])} // <-- UPDATED SRC
                  alt={`${room.type} - View 1`}
                  className="img-fluid rounded-4 w-100"
                  style={{ height: "400px", objectFit: "cover" }}
                  crossOrigin="anonymous"
                />
              </div>
              {/* Display all remaining images */}
              {allImages.length > 1 && (
                <div className="col-lg-6">
                  <div className="row g-3">
                    {allImages.slice(1).map((image, index) => (
                      <div
                        key={index}
                        className={allImages.length === 2 ? "col-12" : "col-6"}
                      >
                        <img
                          src={getAbsoluteImageUrl(image)} // <-- UPDATED SRC
                          alt={`${room.type} - View ${index + 2}`}
                          className="img-fluid rounded-4 w-100"
                          style={{
                            height: allImages.length === 2 ? "400px" : "193px",
                            objectFit: "cover",
                          }}
                          crossOrigin="anonymous"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Details Section */}
          <div className="row">
            <div className="col-lg-8 mb-4">
              {room.detailedDescription && (
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
                  <h3 className="fw-bold mb-3" style={{ color: "#1D3557" }}>
                    Description
                  </h3>
                  <p className="text-muted" style={{ lineHeight: "1.8" }}>
                    {room.detailedDescription}
                  </p>
                </div>
              )}

              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="fw-bold mb-4" style={{ color: "#1D3557" }}>
                  Room Information
                </h4>
                <div className="row g-4">
                  <div className="col-md-6">
                    <p className="mb-2">
                      <strong style={{ color: "#1D3557" }}>Type:</strong>
                      <span className="text-muted ms-2">{room.type}</span>
                    </p>
                    <p className="mb-2">
                      <strong style={{ color: "#1D3557" }}>Room Number:</strong>
                      <span className="text-muted ms-2">
                        #{room.roomNumber}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6">
                    <p className="mb-2">
                      <strong style={{ color: "#1D3557" }}>Capacity:</strong>
                      <span className="text-muted ms-2">
                        {room.capacity} Guest{room.capacity > 1 ? "s" : ""}
                      </span>
                    </p>
                    <p className="mb-2">
                      <strong style={{ color: "#1D3557" }}>Price:</strong>
                      <span className="text-muted ms-2">
                        ${room.price} per night
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="col-lg-4">
              <div
                className="card border-0 shadow-lg rounded-4 p-4 sticky-top"
                style={{ top: "20px" }}
              >
                <h4 className="fw-bold mb-4" style={{ color: "#1D3557" }}>
                  Start Booking
                </h4>
                <h2 className="fw-bold mb-1" style={{ color: "#457B9D" }}>
                  ${room.price}
                  <span className="fs-6 text-muted fw-normal"> per night</span>
                </h2>
                <p className="text-muted mb-4 small">
                  {room.capacity} Guest{room.capacity > 1 ? "s" : ""}
                </p>

                <div className="mb-3">
                  <span
                    className={`badge px-3 py-2 ${
                      room.isAvailable ? "bg-success" : "bg-secondary"
                    }`}
                  >
                    {room.isAvailable ? (
                      <>
                        <i className="bi bi-check-circle me-1"></i>Available
                      </>
                    ) : (
                      "Not Available"
                    )}
                  </span>
                </div>

                <button
                  className="btn btn-lg w-100 fw-bold rounded-pill mb-3"
                  style={{
                    backgroundColor: "#F4A261",
                    borderColor: "#F4A261",
                    color: "#fff",
                  }}
                  disabled={!room.isAvailable}
                  onClick={() => setShowBookingModal(true)}
                >
                  Book Now!
                </button>

                <p className="text-muted small text-center mb-0">
                  You won't be charged yet
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 💡 Rendering Booking Modal Component */}
      {showBookingModal && (
        <BookingModal
          room={room}
          bookingData={bookingData}
          bookingSuccess={bookingSuccess}
          bookingLoading={bookingLoading}
          handleBookingChange={handleBookingChange}
          handleServiceSelect={handleServiceSelect}
          handleBookingSubmit={handleBookingSubmit}
          setShowBookingModal={setShowBookingModal}
        />
      )}

      <Footer />
    </div>
  );
};

export default RoomDetails;