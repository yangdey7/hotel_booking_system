"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RoomServiceFactory } from "../services/RoomServiceFactory";
import RoomCard from "./RoomCard";

const MostPicked = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const roomService = RoomServiceFactory.createRoomService();
        const allRooms = await roomService.getAllRooms();
        setRooms(allRooms.slice(0, 4));
      } catch (err) {
        console.error("[v0] Error fetching rooms:", err);
        setError("Failed to load rooms. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  if (loading) {
    return (
      <section className="rooms-section py-5">
        <div className="container">
          <h2 className="text-center mb-4" style={{ color: "#1D3557" }}>
            Loading rooms...
          </h2>
          <div className="text-center">
            <div
              className="spinner-border"
              role="status"
              style={{ color: "#457B9D" }}
            >
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rooms-section py-5">
        <div className="container">
          <div className="alert alert-warning text-center" role="alert">
            {error}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="rooms-section py-5"
      style={{ backgroundColor: "#F1FAEE" }}
    >
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0" style={{ color: "#1D3557" }}>
            Rooms
          </h2>
          <button
            className="btn btn-link text-decoration-none fw-bold"
            style={{ color: "#457B9D" }}
            onClick={() => navigate("/rooms")}
          >
            Show More →
          </button>
        </div>

        <div className="overflow-auto pb-3" style={{ scrollbarWidth: "thin" }}>
          <div className="d-flex gap-4" style={{ minWidth: "max-content" }}>
            {rooms.map((room) => (
              <div
                key={room.roomID}
                style={{ minWidth: "300px", maxWidth: "200px" }}
              >
                <RoomCard room={room} featured={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MostPicked;
