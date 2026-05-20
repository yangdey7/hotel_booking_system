package com.hbs.backend.validation.booking;

import com.hbs.backend.dto.BookingRequest;
import com.hbs.backend.model.Room;
import com.hbs.backend.repository.RoomRepository;
import com.hbs.backend.service.RoomInventoryService;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(30)
public class RoomAvailabilityValidationHandler extends AbstractBookingValidationHandler {

    private final RoomRepository roomRepository;
    private final RoomInventoryService roomInventoryService;

    public RoomAvailabilityValidationHandler(RoomRepository roomRepository, RoomInventoryService roomInventoryService) {
        this.roomRepository = roomRepository;
        this.roomInventoryService = roomInventoryService;
    }

    @Override
    public void handle(BookingValidationContext context) {
        BookingRequest request = context.getRequest();

        if (isBlank(request.getRoomId())) {
            throw new IllegalArgumentException("Room ID is required.");
        }

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new IllegalArgumentException("Room ID not valid."));

        if (!roomInventoryService.isRoomAvailable(room.getRoomID(), request.getCheckInDate(), request.getCheckOutDate())) {
            throw new IllegalStateException("Room is already reserved.");
        }

        context.setRoom(room);
        handleNext(context);
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
