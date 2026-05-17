package com.hbs.backend.util;

import com.hbs.backend.model.HotelService;
import com.hbs.backend.repository.HotelServiceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@ConditionalOnProperty(prefix = "app.seed.services", name = "enabled", havingValue = "true")
public class ServiceDataSeeder implements CommandLineRunner {

    private final HotelServiceRepository hotelServiceRepository;

    public ServiceDataSeeder(HotelServiceRepository hotelServiceRepository) {
        this.hotelServiceRepository = hotelServiceRepository;
    }

    @Override
    public void run(String... args) {
        try {
            LocalDate validUntil = LocalDate.of(2030, 12, 31);

            seedService(
                    "Breakfast Buffet",
                    "Daily breakfast buffet with hot meals, pastries, fruit, tea, and coffee.",
                    15.0,
                    validUntil
            );
            seedService(
                    "Airport Pickup",
                    "One-way airport pickup arranged by hotel staff before check-in.",
                    25.0,
                    validUntil
            );
            seedService(
                    "Spa Package",
                    "Relaxing spa session with massage and wellness treatment.",
                    45.0,
                    validUntil
            );
            seedService(
                    "Dinner Package",
                    "Three-course dinner package at the hotel restaurant.",
                    35.0,
                    validUntil
            );
            seedService(
                    "Laundry Service",
                    "Same-day laundry service for guest clothing.",
                    12.0,
                    validUntil
            );
            seedService(
                    "Late Checkout",
                    "Extend checkout time for additional convenience.",
                    20.0,
                    validUntil
            );

            System.out.println("[ServiceDataSeeder] Service seed check completed.");
        } catch (Exception ex) {
            System.err.println("[ServiceDataSeeder] Service seeding skipped: " + ex.getMessage());
        }
    }

    private void seedService(String name, String description, double price, LocalDate validUntil) {
        boolean exists = hotelServiceRepository.findAll().stream()
                .anyMatch(service -> name.equalsIgnoreCase(service.getName()));

        if (exists) {
            return;
        }

        HotelService service = new HotelService(name, description, price, validUntil);
        service.setIsAvailable(true);
        hotelServiceRepository.save(service);
    }
}
