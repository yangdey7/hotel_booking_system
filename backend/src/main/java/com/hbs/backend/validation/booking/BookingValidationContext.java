package com.hbs.backend.validation.booking;

import com.hbs.backend.dto.BookingRequest;
import com.hbs.backend.model.HotelService;
import com.hbs.backend.model.Room;

import java.util.ArrayList;
import java.util.List;

public class BookingValidationContext {

    private final BookingRequest request;
    private Room room;
    private List<HotelService> services = new ArrayList<>();

    public BookingValidationContext(BookingRequest request) {
        this.request = request;
    }

    public BookingRequest getRequest() {
        return request;
    }

    public Room getRoom() {
        return room;
    }

    public void setRoom(Room room) {
        this.room = room;
    }

    public List<HotelService> getServices() {
        return services;
    }

    public void setServices(List<HotelService> services) {
        this.services = services;
    }
}
