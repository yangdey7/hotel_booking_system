package com.hbs.backend.pricing;

import com.hbs.backend.model.Room;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Component
@Order(Ordered.LOWEST_PRECEDENCE)
public class StandardRoomPricingStrategy implements RoomPricingStrategy {

    @Override
    public boolean supports(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        return true;
    }

    @Override
    public double calculatePrice(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        long nights = ChronoUnit.DAYS.between(checkInDate, checkOutDate);
        return room.getPrice() * nights;
    }

    @Override
    public String getName() {
        return "STANDARD";
    }
}
