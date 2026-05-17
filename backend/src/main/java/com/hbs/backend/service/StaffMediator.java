package com.hbs.backend.service;

import com.hbs.backend.model.HotelService;
import com.hbs.backend.repository.HotelServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class StaffMediator {

    // Colleague 1: The Repository (Data Access Layer)
    @Autowired
    private HotelServiceRepository serviceRepository;

    // Colleague 2: (Could inject an AuditLogService here, but we'll focus on CRUD)

    // --- CREATE ---
    public HotelService createService(HotelService newService) {
        // Mediator logic: Could validate permissions or log the creation event here
        newService.setIsAvailable(true);
        if (newService.getValidUntil() == null) {
            newService.setValidUntil(LocalDate.MAX); // Set far future date if no expiry
        }
        return serviceRepository.save(newService);
    }

    // --- READ ---
    public List<HotelService> getAllServices() {
        return serviceRepository.findAll();
    }

    public Optional<HotelService> getServiceById(String id) {
        return serviceRepository.findById(id);
    }

    // --- READ (Available Services for Guests) ---
    public List<HotelService> getAvailableServicesForBooking() {
        // Mediator logic: Filters results based on current date
        return serviceRepository.findByIsAvailableTrueAndValidUntilGreaterThanEqual(LocalDate.now());
    }

    // --- UPDATE ---
    public Optional<HotelService> updateService(String id, HotelService updatedDetails) {
        return serviceRepository.findById(id).map(service -> {
            // Mediator logic: Apply updates from DTO to the existing entity
            service.setName(updatedDetails.getName());
            service.setDescription(updatedDetails.getDescription());
            service.setPrice(updatedDetails.getPrice());
            service.setValidUntil(updatedDetails.getValidUntil());
            service.setIsAvailable(updatedDetails.getIsAvailable());
            // Could trigger Observer here to notify systems of a price change
            return serviceRepository.save(service);
        });
    }

    // --- DELETE ---
    public boolean deleteService(String id) {
        if (serviceRepository.existsById(id)) {
            serviceRepository.deleteById(id);
            // Mediator logic: Should also check if any active bookings use this service
            return true;
        }
        return false;
    }
}