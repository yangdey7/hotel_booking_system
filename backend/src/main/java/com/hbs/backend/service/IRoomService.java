package com.hbs.backend.service;
import com.hbs.backend.dto.RoomDetailsResponse;
import com.hbs.backend.dto.RoomRequest;
import com.hbs.backend.dto.RoomResponse;
import com.hbs.backend.model.Room;

import java.util.List;

public interface IRoomService {
    List<RoomResponse> getAllRooms();
    RoomDetailsResponse getRoomDetails(String id);
    // FIX: Change return type from 'Room' to 'RoomResponse'
    RoomResponse createRoom(RoomRequest request);
    RoomResponse updateRoom(String roomId, RoomRequest request);
    void deleteRoom(String roomId);
}