import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getApiBaseUrl } from "../../config/api";

// --- Constants and Utility Functions ---
const API_BASE_URL = getApiBaseUrl();

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

// Status mapping
const STATUS_MAP = {
  PENDING: {
    name: "Pending",
  },
  CONFIRMED: {
    name: "Confirmed",
  },
  CHECKED_IN: {
    name: "Checked In",
  },
  CHECKED_OUT: {
    name: "Completed",
  },
  COMPLETED: {
    name: "Completed",
  },
  CANCELED: { name: "Canceled" },
};

// ✔ Outlined Status Badge (FIXED: white background added)
const getStatusDisplay = (statusKey) => {
  const status = STATUS_MAP[statusKey] || {
    name: statusKey,
  };

  return (
    <span
      className="badge border border-primary text-primary fw-bold px-3 py-2"
      style={{ fontSize: "0.9rem", backgroundColor: "#fff" }}
    >
      {status.name}
    </span>
  );
};

// ✔ Payment Badge (also fixed: white background)
const getPaymentDisplay = (paymentStatus) => {
  if (paymentStatus === "PAID") {
    return (
      <span
        className="badge border border-primary text-primary fw-bold px-3 py-2"
        style={{ backgroundColor: "#fff" }}
      >
        PAID
      </span>
    );
  }
  return (
    <span
      className="badge border border-primary text-primary fw-bold px-3 py-2"
      style={{ backgroundColor: "#fff" }}
    >
      UNPAID
    </span>
  );
};

const getAvailableTransitions = (currentStatus) => {
  switch (currentStatus) {
    case "PENDING":
      return ["CONFIRMED", "CANCELED"];
    case "CONFIRMED":
      return ["CHECKED_IN", "CANCELED"];
    case "CHECKED_IN":
      return ["CHECKED_OUT", "CANCELED"];
    case "CHECKED_OUT":
    case "COMPLETED":
    case "CANCELED":
    default:
      return [];
  }
};

const DetailItem = ({ title, value, isHtml = false }) => (
  <div className="col-md-4 col-sm-6 mb-3">
    <p className="small text-muted mb-0">{title}</p>
    {isHtml ? (
      <p className="fw-bold mb-1" dangerouslySetInnerHTML={{ __html: value }} />
    ) : (
      <p className="fw-bold mb-1 text-truncate">{value}</p>
    )}
  </div>
);

const BookingDetail = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchBookingDetails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 404) {
        setError(`Booking with ID ${bookingId} not found.`);
        setBooking(null);
        return;
      }

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || `HTTP error ${response.status}`);
      }

      const data = await response.json();
      setBooking(data);
    } catch (err) {
      setError(`Failed to load booking details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    fetchBookingDetails();
  }, [fetchBookingDetails]);

  const handleStatusChange = async (newStatus) => {
    if (isUpdating || !booking) return;

    const validTransitions = getAvailableTransitions(booking.status);
    if (!validTransitions.includes(newStatus)) {
      alert(`Invalid status transition.`);
      return;
    }

    setIsUpdating(true);
    let endpoint;
    let msg;

    switch (newStatus) {
      case "CONFIRMED":
        endpoint = `${API_BASE_URL}/bookings/${booking.bookingId}/confirm`;
        msg = "Booking confirmed";
        break;
      case "CHECKED_IN":
        endpoint = `${API_BASE_URL}/bookings/${booking.bookingId}/checkin`;
        msg = "Guest checked in";
        break;
      case "CHECKED_OUT":
        endpoint = `${API_BASE_URL}/bookings/${booking.bookingId}/checkout`;
        msg = "Guest checked out";
        break;
      case "CANCELED":
        endpoint = `${API_BASE_URL}/bookings/${booking.bookingId}/cancel`;
        msg = "Booking canceled";
        break;
      default:
        return;
    }

    try {
      const response = await fetch(endpoint, { method: "PUT" });
      if (!response.ok) throw new Error("Failed to update status");

      const responseData = await response.json().catch(() => null);
      setBooking((prev) => ({
        ...prev,
        status:
          responseData?.currentState ||
          (newStatus === "CHECKED_OUT" ? "COMPLETED" : newStatus),
      }));
      alert(msg);
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePaymentToggle = async (currentStatus) => {
    if (isUpdating || currentStatus === "PAID") return;

    setIsUpdating(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/bookings/${booking.bookingId}/payment/paid`,
        { method: "PUT" }
      );

      if (!response.ok) throw new Error("Payment update failed");

      setBooking((prev) => ({ ...prev, paymentStatus: "PAID" }));
      alert("Payment marked as PAID.");
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading)
    return (
      <div className="container-fluid pt-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );

  if (error || !booking)
    return (
      <div className="container-fluid pt-4">
        <div className="alert alert-primary">{error}</div>
        <button
          className="btn btn-outline-secondary mt-3"
          onClick={() => navigate("/staff/home")}
        >
          &larr; Back
        </button>
      </div>
    );

  const roomCapacity =
    booking.roomType === "Suite" ? 5 : booking.roomType === "Double" ? 3 : 1;

  const services = booking.services || [];
  const transitions = getAvailableTransitions(booking.status);
  const isPaid = booking.paymentStatus === "PAID";

  return (
    <div className="container-fluid pt-4">
      {/* HEADER UPDATED */}
      <div className="d-flex justify-content-start align-items-center mb-4 border-bottom pb-3 gap-3">
        <button
          className="btn btn-link text-decoration-none px-0"
          onClick={() => navigate(-1)}
        >
          &larr; Back
        </button>

        <h3 className="mb-0">Booking Details</h3>
      </div>

      <div className="row g-4">
        {/* LEFT COLUMN */}
        <div className="col-lg-8">
          {/* Status & Payment Card: shadow-sm REMOVED */}
          <div className="card border-0 mb-4"> 
            <div className="card-header bg-primary text-white p-3 d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Current Status & Payment</h5>

              {/* ✔ Outlined badge now has white background */}
              {getStatusDisplay(booking.status)}
            </div>

            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <p className="small text-muted mb-0">Payment Status</p>
                  {getPaymentDisplay(booking.paymentStatus)}
                </div>

                <button
                  className={`btn btn-lg ${
                    isPaid
                      ? "btn-outline-primary border-2 disabled text-primary fw-bold"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => handlePaymentToggle(booking.paymentStatus)}
                  disabled={isUpdating || isPaid}
                >
                  {isPaid ? "Payment Received" : "Mark as Paid"}
                </button>
              </div>

              <h5 className="mb-3 text-dark">Staff Actions (Next Status)</h5>

              {transitions.length > 0 ? (
                <div className="btn-group w-100">
                  {transitions.map((key) => {
                    const name =
                      key === "CHECKED_OUT"
                        ? "Complete Booking"
                        : STATUS_MAP[key]?.name || key;

                    return (
                      <button
                        key={key}
                        className="btn btn-outline-primary text-uppercase fw-bold"
                        onClick={() => handleStatusChange(key)}
                        disabled={isUpdating}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="alert alert-info text-center">
                  No further status changes allowed.
                </div>
              )}
            </div>
          </div>

          {/* DETAILS CARD: shadow-sm REMOVED */}
          <div className="card border-0">
            <div className="card-header bg-light p-3">
              <h5 className="mb-0 text-dark">Details</h5>
            </div>
            <div className="card-body">
              <div className="row border-bottom mb-3 pb-3">
                <h6 className="text-primary mb-3">Guest Information</h6>
                <DetailItem title="Name" value={booking.guestName} />
                <DetailItem title="Email" value={booking.guestEmail} />
                <DetailItem title="Phone" value={booking.guestPhone || "N/A"} />
              </div>

              <div className="row border-bottom mb-3 pb-3">
                <h6 className="text-primary mb-3">Room Information</h6>
                <DetailItem title="Room Number" value={booking.roomNumber} />
                <DetailItem title="Room Type" value={booking.roomType} />
                <DetailItem title="Capacity" value={roomCapacity} />
              </div>

              <div className="row">
                <h6 className="text-primary mb-3">Dates</h6>
                <DetailItem
                  title="Check-in Date"
                  value={formatDate(booking.checkInDate)}
                />
                <DetailItem
                  title="Check-out Date"
                  value={formatDate(booking.checkOutDate)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-lg-4">
          {/* Financial Summary Card: shadow-sm REMOVED */}
          <div
            className="card border-0 sticky-top"
            style={{ top: "20px" }}
          >
            <div className="card-header bg-primary text-white p-3">
              <h4 className="mb-0">Financial Summary</h4>
            </div>
            <div className="card-body">
              <h5 className="mb-3">Base & Extra Services</h5>

              <div className="d-flex justify-content-between small text-muted">
                <span>Room Base Price</span>
                <span className="fw-bold">
                  Nu. {(booking.basePrice || 0).toFixed(2)}
                </span>
              </div>

              <div className="mt-3 mb-3 border-bottom pb-3">
                {services.length > 0 ? (
                  services.map((service, i) => (
                    <div
                      key={i}
                      className="d-flex justify-content-between mb-1"
                    >
                      <span>{service.name}</span>
                      <span className="fw-bold text-primary">
                        +Nu. {(service.price || 0).toFixed(2)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-muted fst-italic small">
                    No additional services requested.
                  </p>
                )}
              </div>

              <div className="d-flex justify-content-between pt-3">
                <h4 className="fw-bold text-uppercase mb-0">Total Cost</h4>
                <h3 className="text-primary fw-bolder mb-0">
                  Nu. {(booking.totalPrice || 0).toFixed(2)}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetail;
