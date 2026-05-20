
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
        styleSheet.innerText =
          INJECTED_STRIPED_CSS +
          "\n.rooms-table tbody tr:nth-child(even){background-color:rgba(241,250,238,0.75)!important;}" +
          "\n.rooms-table tbody tr:hover{background-color:rgba(244,162,97,0.14)!important;}" +
          "\n.rooms-table .btn{border-radius:6px!important;}";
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
    <div className="container-fluid py-4">
      {/* Header and Action Button */}
      <div className="staff-page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="staff-page-title mb-2">Rooms</h4>

          <p className="staff-page-subtitle mb-0">
            {loading ? "Loading..." : `Showing ${rooms.length} results`}
          </p>
        </div>
        <div>
          <button 
            className="staff-primary-btn btn"
            onClick={handleListNewRoom}
          >
            List new room
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-secondary" role="status"></div>
          <p className="mt-2">Loading rooms...</p>
        </div>
      )}

      {!loading && rooms.length > 0 && (
        <div className="staff-surface table-responsive">
          <table className="staff-table table table-borderless align-middle rooms-table">
            <thead>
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
                      className="staff-outline-btn btn btn-sm me-2"
                      style={{ width: '70px' }}
                      onClick={() => handleEditRoom(room.roomID)}
                    >
                      Edit
                    </button>
                    <button
                      className="staff-primary-btn btn btn-sm"
                      style={{ width: '70px' }}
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
