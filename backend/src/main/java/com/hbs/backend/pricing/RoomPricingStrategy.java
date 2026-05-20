package com.hbs.backend.pricing;

import com.hbs.backend.model.Room;

import java.time.LocalDate;

public interface RoomPricingStrategy {
    boolean supports(Room room, LocalDate checkInDate, LocalDate checkOutDate);

    double calculatePrice(Room room, LocalDate checkInDate, LocalDate checkOutDate);

    String getName();
}
