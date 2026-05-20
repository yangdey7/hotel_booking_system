package com.hbs.backend.pricing;

import com.hbs.backend.model.Room;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@Order(10)
public class SeasonalRoomPricingStrategy implements RoomPricingStrategy {

    private static final double PEAK_SEASON_MULTIPLIER = 1.25;

    @Override
    public boolean supports(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        return checkInDate.datesUntil(checkOutDate).anyMatch(this::isPeakSeasonNight);
    }

    @Override
    public double calculatePrice(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        return checkInDate.datesUntil(checkOutDate)
                .mapToDouble(date -> room.getPrice() * (isPeakSeasonNight(date) ? PEAK_SEASON_MULTIPLIER : 1.0))
                .sum();
    }

    @Override
    public String getName() {
        return "SEASONAL";
    }

    private boolean isPeakSeasonNight(LocalDate date) {
        int month = date.getMonthValue();
        int day = date.getDayOfMonth();
        return (month == 12 && day >= 20) || (month == 1 && day <= 5);
    }
}
