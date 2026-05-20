package com.hbs.backend.pricing;

import com.hbs.backend.model.Room;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RoomPricingService {

    private final List<RoomPricingStrategy> pricingStrategies;

    public RoomPricingService(List<RoomPricingStrategy> pricingStrategies) {
        this.pricingStrategies = pricingStrategies;
    }

    public double calculateBasePrice(Room room, LocalDate checkInDate, LocalDate checkOutDate) {
        return pricingStrategies.stream()
                .filter(strategy -> strategy.supports(room, checkInDate, checkOutDate))
                .findFirst()
                .orElseThrow(() -> new IllegalStateException("No pricing strategy available."))
                .calculatePrice(room, checkInDate, checkOutDate);
    }
}
