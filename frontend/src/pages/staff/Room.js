
// File: src/pages/staff/Room.js (MODIFIED with safe length check)
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RoomServiceFactory } from "../../services/RoomServiceFactory";

// Use an actual service instance
const roomService = RoomServiceFactory.createRoomService().getRealService();

// --- CSS AS JAVASCRIPT STRING (Remains the same) ---
const INJECTED_STRIPED_CSS = `
  /* HIGH SPECIFICITY FIX FOR STRIPING - Applied to both booking-table and rooms-table */
  
  .rooms-table tbody tr, .booking-table tbody tr {
    /* Set all rows to transparent background first */
    background-color: transparent !important;
  }
  
  /* Select every EVEN row (2nd, 4th, 6th, etc.) and apply the desired light gray color */
  .rooms-table tbody tr:nth-child(even), .booking-table tbody tr:nth-child(even) {
    background-color: #F8F8FD !important; 
  }

  /* Ensure text remains bold for Room Number (1st) and Price (3rd) columns in the Rooms table */
  .rooms-table td:nth-child(1), 
  .rooms-table td:nth-child(3) {
    font-weight: bold;
  }

  /* Match button style closely to the image (sharp corners) */
  .rooms-table .btn {
    border-radius: 0 !important;
    padding: 0.25rem 0.75rem; /* Adjust padding for visual consistency */
  }
`;

const Room = () => {
  const navigate = useNavigate();

  // State for fetched room data. Simplified since we are not paginating.
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Effect to inject CSS once (remains the same)
  useEffect(() => {
    if (typeof document !== "undefined") {
      const styleSheetId = "rooms-table-style";
      if (!document.getElementById(styleSheetId)) {
        const styleSheet = document.createElement("style");
        styleSheet.type = "text/css";
        styleSheet.id = styleSheetId;
        styleSheet.innerText = INJECTED_STRIPED_CSS;
        document.head.appendChild(styleSheet);
      }
    }
  }, []);

  // --- ROOM FETCH LOGIC (Non-paginated) ---
  const fetchRooms = async () => {
    setLoading(true);
    setError(null);
    try {
      // FIX: Call getAllRooms with NO parameters to match the backend interface
      const data = await roomService.getAllRooms();

      // The backend returns List<RoomResponse>, so 'data' should be the array
      setRooms(data || []);
    } catch (err) {
      console.error("Error fetching rooms:", err);
      setError("Failed to fetch rooms list. Check API server status.");
      setRooms([]); // Reset content to an empty array on error
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchRooms();
  }, []);

  // --- DELETE LOGIC ---
  const handleDeleteRoom = async (roomID) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        await roomService.deleteRoom(roomID);
        alert("Room deleted successfully!");
        // After deleting, re-fetch the room list
        fetchRooms();
      } catch (err) {
        alert("Failed to delete room: " + err.message);
      }
    }
  };

  // --- NAVIGATION HANDLERS ---
  const handleListNewRoom = () => {
    navigate("/staff/room/add");
  };

  const handleEditRoom = (roomID) => {
    navigate(`/staff/room/edit/${roomID}`);
  };
  // ---------------------------

  // Removed Pagination Controls and related variables (totalElements, totalPages, number)

  return (
    <div className="container-fluid pt-4">
      {/* Header and Action Button */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h4 className="mb-2">Rooms</h4>

          <p className="text-muted mb-0">
            {loading ? "Loading..." : `Showing ${rooms.length} results`}
          </p>
        </div>
        <div>
          <button 
            className="btn btn-primary rounded-0"
            onClick={handleListNewRoom}
          >
            List new room
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border" role="status"></div>
          <p className="mt-2">Loading rooms...</p>
        </div>
      )}

      {!loading && rooms.length > 0 && (
        <div className="table-responsive">
          <table className="table table-borderless align-middle rooms-table">
            <thead style={{ borderBlock: "1px solid #dee2e6" }}>
              <tr className="text-muted small">
                <th>Room Number</th>
                <th>Room Type</th>
                <th>Room Price</th>
                <th>Room Capacity</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {/* This map function is now safe */}
              {rooms.map((room) => (
                <tr key={room.roomID}>
                  <td>{room.roomNumber}</td>
                  <td>{room.type}</td>
                  <td>Nu. {room.price ? room.price.toFixed(2) : "0.00"}</td>
                  <td>{room.capacity}</td>

                  {/* Action Column */}
                  <td>
                    <button
                      className="btn btn-sm me-2 rounded-0"
                      style={{ border: "1px solid #0d6efd", color: "#0d6efd", width: '70px' }}
                      onClick={() => handleEditRoom(room.roomID)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm rounded-0"
                      style={{ backgroundColor: "#0d6efd", color: "white", width: '70px' }}
                      onClick={() => handleDeleteRoom(room.roomID)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Removed Pagination Controls */}
        </div>
      )}

      {!loading && rooms.length === 0 && (
        <div className="alert alert-info text-center">
          No rooms listed yet. Click "List new room" to add one.
        </div>
      )}
    </div>
  );
};

export default Room;