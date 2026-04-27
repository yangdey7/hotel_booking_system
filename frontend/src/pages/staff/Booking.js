import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// --- CSS AS JAVASCRIPT STRING (ENSURING STRIPING WORKS ACROSS ALL TABLES) ---
const INJECTED_STRIPED_CSS = `
/* Remove row borders */
.booking-table tbody tr {
  border-bottom: none !important;
}

/* Keep only the header bottom border */
.booking-table thead tr {
  border-bottom: 1px solid #dee2e6 !important;
  border-top: 1px solid #dee2e6 !important;
}

/* Also remove Bootstrap table borders */
.booking-table td,
.booking-table th {
  border-bottom: none !important;
}

/* Make buttons sharp */
.booking-table .btn,
.payment-btn,
.dropdown-toggle {
  border-radius: 0 !important;
}

/* === NEW: Fixed width for the Payment Column === */
.booking-table .payment-td {
    width: 120px; /* Adjust this width as needed for your layout */
    min-width: 120px;
}
/* Ensure the button inside the fixed-width cell takes full available width */
.booking-table .payment-td .payment-btn {
    width: 100%;
    /* Keep width: 100% and let the container td control the overall column width */
}
`;



// Utility function to format date
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short", // Changed to short for brevity in table
    year: "numeric",
    timeZone: "UTC",
  });
};

// Map status keys to display names
const STATUS_MAP = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Checked In",
  CHECKED_OUT: "Completed", // CHECKED_OUT is the frontend display for backend's COMPLETED
  CANCELED: "Canceled",
};

/**
 * Returns the list of valid next status transitions based on the current status.
 * This enforces the state machine logic for staff interaction.
 * @param {string} currentStatus - The current status of the booking.
 * @returns {string[]} An array of status keys that the staff can transition to.
 */
const getAvailableTransitions = (currentStatus) => {
  switch (currentStatus) {
    case "PENDING":
      return ["CONFIRMED", "CANCELED"];
    case "CONFIRMED":
      return ["CHECKED_IN", "CANCELED"];
    case "CHECKED_IN":
      return ["CHECKED_OUT", "CANCELED"]; // CHECKED_OUT maps to COMPLETED endpoint
    case "CHECKED_OUT":
    case "CANCELED":
    default:
      return []; // No transitions allowed from final states
  }
};

// Helper function to get status badge class
const getStatusBadgeClass = (status) => {
  switch (status) {
    case "PENDING":
      return "btn-outline-primary"; 
    case "CONFIRMED":
      return "btn-outline-primary"; 
    case "CHECKED_IN":
      return "btn-outline-primary"; 
    case "CHECKED_OUT":
      return "btn-outline-primary"; 
    case "CANCELED":
      return "btn-outline-primary"; 
    default:
      return "btn-outline-primary";
  }
};

const Booking = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const API_BASE_URL =
    process.env.REACT_APP_API_URL || "http://localhost:8000/api";

  // --- Inject CSS for table styling ---
  useEffect(() => {
    if (typeof document !== "undefined") {
      const styleSheetId = "booking-table-style";
      if (!document.getElementById(styleSheetId)) {
        const styleSheet = document.createElement("style");
        styleSheet.type = "text/css";
        styleSheet.id = styleSheetId;
        styleSheet.innerText = INJECTED_STRIPED_CSS;
        document.head.appendChild(styleSheet);
      }
    }
  }, []);

  // --- API Call to Fetch All Bookings ---
  const fetchBookings = async () => {
    setLoading(true);
    try {
      // FIX: Using the existing backend endpoint /api/bookings
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
      alert("Failed to load bookings: " + error.message);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // --- API Calls for Updates ---

  // Handles toggling payment status (restricted to only setting PAID)
  const handlePaymentToggle = async (bookingID, currentStatus) => {
    if (isUpdating) return;

    // CONSTRAINT CHECK: Backend only supports marking payment as PAID
    if (currentStatus === "PAID") {
      alert(
        "Payment is already Paid. The current backend API does not support marking a payment as Unpaid."
      );
      return;
    }

    setIsUpdating(true);
    const newStatus = "PAID"; // Force to PAID for the API call

    try {
      // FIX: Using the existing backend endpoint: PUT /api/bookings/{id}/payment/paid
      const response = await fetch(
        `${API_BASE_URL}/bookings/${bookingID}/payment/paid`, // Corrected URL
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to update payment status. Status: ${response.status}`
        );
      }

      // OPTIMISTIC UPDATE: Update the local state
      setBookings((prevBookings) =>
        prevBookings.map((booking) => {
          if (booking.bookingId === bookingID) {
            return { ...booking, paymentStatus: newStatus };
          }
          return booking;
        })
      );
    } catch (error) {
      console.error("Payment toggle failed:", error);
      alert("Error updating payment status. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  // Handles changing the booking status using dedicated endpoints
  const handleStatusChange = async (bookingID, newStatus) => {
    if (isUpdating) return;

    // Safety check to ensure the new status is a valid transition
    const currentBooking = bookings.find((b) => b.bookingId === bookingID);
    if (!currentBooking) {
      alert("Booking not found locally.");
      return;
    }

    const validTransitions = getAvailableTransitions(currentBooking.status);
    if (!validTransitions.includes(newStatus)) {
      alert(
        `Invalid status transition from ${currentBooking.status} to ${newStatus}.`
      );
      return;
    }

    setIsUpdating(true);

    let endpoint;
    let successfulMessage;
    // FIX: Map the status to the specific backend endpoint
    switch (newStatus) {
      case "CONFIRMED":
        endpoint = `${API_BASE_URL}/bookings/${bookingID}/confirm`;
        successfulMessage = "Booking confirmed";
        break;
      case "CHECKED_IN":
        endpoint = `${API_BASE_URL}/bookings/${bookingID}/checkin`;
        successfulMessage = "Guest checked in";
        break;
      case "CHECKED_OUT":
        endpoint = `${API_BASE_URL}/bookings/${bookingID}/checkout`; // Maps to COMPLETED in backend service
        successfulMessage = "Guest checked out/Booking completed";
        break;
      case "CANCELED":
        endpoint = `${API_BASE_URL}/bookings/${bookingID}/cancel`;
        successfulMessage = "Booking canceled";
        break;
      default:
        alert(
          `Status transition to ${newStatus} is not supported or required.`
        );
        setIsUpdating(false);
        return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        // Attempt to read error message from the body
        const errorData = await response
          .json()
          .catch(() => ({ message: "Unknown server error." }));
        throw new Error(
          errorData.message ||
            `Failed to update status. Status: ${response.status}`
        );
      }

      // OPTIMISTIC UPDATE: Update the local state
      setBookings((prevBookings) =>
        prevBookings.map((booking) => {
          if (booking.bookingId === bookingID) {
            // NOTE: The status is COMPLETED in the backend but CHECKED_OUT in the frontend mapping
            const statusToSet =
              newStatus === "CHECKED_OUT" ? "CHECKED_OUT" : newStatus;
            return { ...booking, status: statusToSet };
          }
          return booking;
        })
      );
      console.log(successfulMessage);
    } catch (error) {
      console.error("Status change failed:", error);
      alert("Error updating booking status: " + error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  // Navigate to booking detail page on row click
  const handleRowClick = (bookingID) => {
    // Navigate to a detail page (assuming you have a staff detail route)
    navigate(`/staff/booking-detail/${bookingID}`);
  };

  // --- Rendering ---

  if (loading) {
    return (
      <div className="container-fluid pt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid pt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="mb-0">Bookings Dashboard</h3>
          <p className="text-muted mb-0">
            Manage all existing reservations. ({bookings.length} total)
          </p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="alert alert-info rounded-0 mt-4" role="alert">
          No bookings found. Please ensure the backend is running and connected.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle booking-table">
            <thead>
              <tr className="text-muted small">
                <th>Room</th>
                <th>Type</th>
                <th>Guest</th>
                <th>Email</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Price</th>
                <th className="text-center payment-td">Payment</th> {/* Added payment-td to header */}
                <th className="text-center">Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => {
                const availableTransitions = getAvailableTransitions(
                  booking.status
                );
                const isFinalState = availableTransitions.length === 0;

                return (
                  <tr
                    key={booking.bookingId}
                    onClick={() => handleRowClick(booking.bookingId)}
                  >
                    {/* Room Number & Type */}
                    <td>{booking.roomNumber || "N/A"}</td>
                    <td>{booking.roomType || "N/A"}</td>
                    {/* Guest Info */}
                    <td>
                      <strong>{booking.guestName || "N/A"}</strong>
                    </td>
                    <td>{booking.guestEmail || "N/A"}</td>
                    {/* Dates & Price */}
                    <td>{formatDate(booking.checkInDate)}</td>
                    <td>{formatDate(booking.checkOutDate)}</td>
                    <td>
                      <span className="fw-bold">
                        Nu. {(booking.totalPrice || 0).toFixed(2)}
                      </span>
                    </td>

                    {/* Payment Button (Fixed Width) */}
                    <td className="text-center payment-td"> {/* Added payment-td class here */}
                      <button
                        className={`btn btn-sm payment-btn ${
                          booking.paymentStatus === "PAID"
                            ? "btn-primary" // Green for Paid
                            : "btn-outline-primary" // Outline Red for Unpaid
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePaymentToggle(
                            booking.bookingId,
                            booking.paymentStatus
                          );
                        }}
                        disabled={
                          isUpdating || booking.paymentStatus === "PAID"
                        }
                      >
                        {booking.paymentStatus === "PAID" ? "Paid" : "Unpaid"}
                      </button>
                    </td>

                    {/* Status Dropdown */}
                    <td className="text-center">
                      <div
                        className="dropdown"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className={`btn btn-sm dropdown-toggle ${getStatusBadgeClass(
                            booking.status
                          )}`}
                          type="button"
                          id={`statusDropdown-${booking.bookingId}`}
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                          disabled={isUpdating || isFinalState}
                          style={{ width: "120px" }}
                        >
                          {STATUS_MAP[booking.status] || booking.status}
                        </button>

                        {/* Only show the dropdown menu if transitions are possible */}
                        {!isFinalState && (
                          <ul
                            className="dropdown-menu dropdown-menu-end"
                            aria-labelledby={`statusDropdown-${booking.bookingId}`}
                          >
                            {availableTransitions.map((statusKey) => (
                              <li key={statusKey}>
                                <a
                                  className={`dropdown-item ${
                                    booking.status === statusKey ? "active" : ""
                                  }`}
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleStatusChange(
                                      booking.bookingId,
                                      statusKey
                                    );
                                  }}
                                >
                                  {STATUS_MAP[statusKey]}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Booking;