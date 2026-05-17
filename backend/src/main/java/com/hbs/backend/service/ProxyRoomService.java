package com.hbs.backend.service;

import com.hbs.backend.dto.RoomDetailsResponse;
import com.hbs.backend.dto.RoomRequest;
import com.hbs.backend.dto.RoomResponse;
import com.hbs.backend.model.Room;
import com.hbs.backend.repository.RoomDetailsRepository;
import com.hbs.backend.repository.RoomRepository;

import java.util.List;
import java.util.stream.Collectors;

public class ProxyRoomService implements IRoomService {

    private final RoomRepository roomRepository;
    private final RoomDetailsRepository roomDetailsRepository;
    private RealRoomService realRoomService;

    public ProxyRoomService(RoomRepository roomRepository, RoomDetailsRepository roomDetailsRepository) {
        this.roomRepository = roomRepository;
        this.roomDetailsRepository = roomDetailsRepository;
        System.out.println("[ProxyRoomService] Manually instantiated");
    }

    private RealRoomService getRealService() {
        if (realRoomService == null) {
            System.out.println("[ProxyRoomService] Lazy loading RealRoomService (first heavy request)");
            realRoomService = new RealRoomService(roomRepository, roomDetailsRepository);
        }
        return realRoomService;
    }

    @Override
    public List<RoomResponse> getAllRooms() {
        System.out.println("[ProxyRoomService] Lightweight request handled directly");

        return roomRepository.findAll().stream()
                .map(room -> new RoomResponse(
                        room.getRoomID(),
                        room.getRoomNumber(),
                        room.getType(),
                        room.getPrice(),
                        room.getCapacity(),
                        room.getIsAvailable(),
                        room.getThumbnailImage()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public RoomDetailsResponse getRoomDetails(String id) {
        System.out.println("[ProxyRoomService] Heavy request → Delegating to RealRoomService");
        return getRealService().getRoomDetails(id);
    }

    @Override
    public RoomResponse createRoom(RoomRequest request) { // FIX: Changed return type to RoomResponse
        System.out.println("[ProxyRoomService] Create request → Delegating to RealRoomService");
        return getRealService().createRoom(request); // RealRoomService must now return RoomResponse
    }

    @Override
    public RoomResponse updateRoom(String roomId, RoomRequest request) {
        System.out.println("[ProxyRoomService] Update request → Delegating to RealRoomService");
        return getRealService().updateRoom(roomId, request);
    }

    @Override
    public void deleteRoom(String roomId) {
        System.out.println("[ProxyRoomService] Delete request → Delegating to RealRoomService");
        getRealService().deleteRoom(roomId);
    }
}