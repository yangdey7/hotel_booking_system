// File: src/pages/staff/EditRoomWrapper.js

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { RoomServiceFactory } from "../services/RoomServiceFactory";
import RoomForm from "../pages/staff/RoomForm";

const roomService = RoomServiceFactory.createRoomService().getRealService();

const EditRoomWrapper = () => {
  // Get the room ID from the URL path
  const { roomID } = useParams();

  const [roomData, setRoomData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoomDetails = async () => {
      try {
        // The room details endpoint is /api/rooms/{id}/details (from your Java controller)
        const data = await roomService.getRoomDetails(roomID);

        // IMPORTANT: The backend returns RoomDetailsResponse.
        // We map this back to the shape the form expects (RoomRequest fields).
        setRoomData({
          roomID: data.roomID,
          roomNumber: data.roomNumber,
          type: data.type,
          price: data.price,
          capacity: data.capacity,
          detailedDescription: data.detailedDescription,
          // Note: We don't load file objects (thumbnailImage, images) here,
          // only text data, as file inputs are read-only for security.
        });
      } catch (err) {
        console.error("Error fetching room details:", err);
        setError("Failed to load room details for editing.");
      } finally {
        setLoading(false);
      }
    };

    if (roomID) {
      fetchRoomDetails();
    } else {
      setLoading(false);
    }
  }, [roomID]);

  if (loading) {
    return (
      <div className="container-fluid pt-4 text-center">
        <div className="spinner-border" role="status"></div>
        <p className="mt-2">Loading room details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger container-fluid pt-4">{error}</div>
    );
  }

  if (!roomData) {
    return (
      <div className="alert alert-warning container-fluid pt-4">
        Room details not found.
      </div>
    );
  }

  // Pass the fetched data to RoomForm and set isEdit flag
  return <RoomForm initialData={roomData} isEdit={true} />;
};

export default EditRoomWrapper;
