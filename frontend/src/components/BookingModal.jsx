"use client";

import { BsCheckCircleFill } from "react-icons/bs";
import React, { useState, useEffect } from "react";
import { getApiBaseUrl } from "../config/api";

const BookingModal = ({
  room,
  bookingData,
  bookingSuccess,
  bookingLoading,
  handleBookingChange,
  handleServiceSelect,
  handleBookingSubmit,
  setShowBookingModal,
}) => {
  // availableServices now stores objects { id, name }
  const [availableServices, setAvailableServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState(null);

  useEffect(() => {
    // The services endpoint is correctly located in the staff controller
    const SERVICES_API_URL = `${getApiBaseUrl()}/staff/services`;

    const fetchServices = async () => {
      try {
        const response = await fetch(SERVICES_API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // Map to objects with id and name. Assuming the backend uses 'id' for the service ID.
        const serviceObjects = data.map((service) => ({
            id: service.id, 
            name: service.name,
        }));

        setAvailableServices(serviceObjects);
        setServicesLoading(false);
      } catch (error) {
        console.error("Error fetching available services:", error);
        setServicesError("Failed to load services. Please try again.");
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  // Helper function to get service names for display based on selected IDs
  const getSelectedServiceNames = () => {
    return availableServices
        .filter(service => bookingData.selectedServiceIds.includes(service.id))
        .map(service => service.name);
  }

  return (
    <>
      <style global jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div
        className="modal show d-block"
        tabIndex="-1"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4 p-4">
            <div
              className="modal-header border-0 pb-0"
              style={{ minHeight: "60px" }}
            >
              <h5 className="modal-title fw-bold" style={{ color: "#1D3557" }}>
                Complete Your Booking for {room.type}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowBookingModal(false)}
              ></button>
            </div>

            <div
              className="modal-body p-4 hide-scrollbar"
              style={{ maxHeight: "70vh", overflowY: "auto" }}
            >
              {bookingSuccess ? (
                <div className="text-center py-4">
                  <BsCheckCircleFill
                    style={{ fontSize: "4rem", color: "#F4A261" }}
                  />
                  <h4 className="fw-bold mt-3" style={{ color: "#1D3557" }}>
                    Booking Successful!
                  </h4>
                  <p className="text-muted">Redirecting to home...</p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit}>
                  <div className="mb-3">
                    <label
                      className="form-label fw-bold"
                      style={{ color: "#1D3557" }}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="guestName"
                      value={bookingData.guestName}
                      onChange={handleBookingChange}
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
                      className="form-control"
                      name="guestEmail"
                      value={bookingData.guestEmail}
                      onChange={handleBookingChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      className="form-label fw-bold"
                      style={{ color: "#1D3557" }}
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      name="guestPhone"
                      value={bookingData.guestPhone}
                      onChange={handleBookingChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      className="form-label fw-bold"
                      style={{ color: "#1D3557" }}
                    >
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      name="checkIn"
                      value={bookingData.checkIn}
                      onChange={handleBookingChange}
                      min={today}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      className="form-label fw-bold"
                      style={{ color: "#1D3557" }}
                    >
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      name="checkOut"
                      value={bookingData.checkOut}
                      onChange={handleBookingChange}
                      min={bookingData.checkIn || today}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      className="form-label fw-bold d-block"
                      style={{ color: "#1D3557" }}
                    >
                      Choose Services (Optional)
                    </label>

                    <div
                      className="input-group dropdown"
                      data-bs-auto-close="outside"
                    >
                      <input
                        type="text"
                        className="form-control"
                        placeholder={
                          // Use service names for display
                          getSelectedServiceNames().length > 0
                            ? getSelectedServiceNames().join(", ")
                            : "Select extra services..."
                        }
                        readOnly
                      />

                      <button
                        className="btn btn-outline-secondary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                      ></button>

                      <ul className="dropdown-menu dropdown-menu-end w-100">
                        {servicesLoading && (
                          <li className="px-3 py-2 text-muted">
                            Loading services...
                          </li>
                        )}

                        {servicesError && (
                          <li className="px-3 py-2 text-danger">
                            {servicesError}
                          </li>
                        )}

                        {!servicesLoading &&
                          availableServices.length > 0 &&
                          availableServices.map((service) => (
                            <li key={service.id}>
                              <button
                                type="button"
                                className="dropdown-item d-flex justify-content-between align-items-center"
                                // Pass the full service object to the handler
                                onClick={() => handleServiceSelect(service)}
                              >
                                {service.name}

                                {bookingData.selectedServiceIds.includes(
                                  service.id // Check for inclusion using the ID
                                ) && <span>✓</span>}
                              </button>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn w-100 mt-2"
                    style={{
                      backgroundColor: "#457B9D",
                      color: "white",
                      fontWeight: "bold",
                    }}
                    disabled={bookingLoading}
                  >
                    {bookingLoading ? "Processing..." : "Confirm Booking"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingModal;
