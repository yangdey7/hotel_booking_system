package com.hbs.backend.pricing;

import com.hbs.backend.model.Room;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.DayOfWeek;
import java.time.LocalDate;

@Component
@Order(20)
public class WeekendRoomPricingStrategy implements RoomPricingStrategy {

    private static final double WEEKEND_MULTIPLIER = 1.15;

    @Override
    public boolean supports(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        return checkInDate.datesUntil(checkOutDate).anyMatch(this::isWeekendNight);
    }

    @Override
    public double calculatePrice(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        return checkInDate.datesUntil(checkOutDate)
                .mapToDouble(date -> room.getPrice() * (isWeekendNight(date) ? WEEKEND_MULTIPLIER : 1.0))
                .sum();
    }

    @Override
    public String getName() {
        return "WEEKEND";
    }

    private boolean isWeekendNight(LocalDate date) {
        DayOfWeek day = date.getDayOfWeek();
        return day == DayOfWeek.FRIDAY || day == DayOfWeek.SATURDAY;
    }
}
