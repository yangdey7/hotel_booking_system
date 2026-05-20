package com.hbs.backend.service;

import com.hbs.backend.dto.HotelServiceResponse;
import com.hbs.backend.model.HotelService;
import com.hbs.backend.repository.HotelServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class HotelServiceService {

    @Autowired
    private HotelServiceRepository hotelServiceRepository;

    // FIX: Added method required by BookingService.java
    /**
     * Fetches a list of HotelService entities for the given list of IDs.
     * Used by the BookingService for @DBRef association.
     */
    public List<HotelService> getServicesByIds(List<String> ids) {
        if (ids == null || ids.isEmpty()) {
            return List.of();
        }

        // Uses the findAllById method from MongoRepository
        return hotelServiceRepository.findAllById(ids);
    }

    public List<HotelServiceResponse> getAvailableServices() {
        List<HotelService> services = hotelServiceRepository
                .findByIsAvailableTrueAndValidUntilGreaterThanEqual(LocalDate.now());

        return services.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<HotelServiceResponse> getAllServices() {
        return hotelServiceRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public Optional<HotelServiceResponse> getServiceById(String id) {
        return hotelServiceRepository.findById(id)
                .map(this::mapToResponse);
    }

    public HotelServiceResponse createService(HotelService service) {
        HotelService saved = hotelServiceRepository.save(service);
        return mapToResponse(saved);
    }

    public Optional<HotelServiceResponse> updateService(String id, HotelService serviceDetails) {
        return hotelServiceRepository.findById(id)
                .map(existing -> {
                    existing.setName(serviceDetails.getName());
                    existing.setDescription(serviceDetails.getDescription());
                    existing.setPrice(serviceDetails.getPrice());
                    existing.setIsAvailable(serviceDetails.getIsAvailable());
                    existing.setValidUntil(serviceDetails.getValidUntil());
                    return mapToResponse(hotelServiceRepository.save(existing));
                });
    }

    public boolean deleteService(String id) {
        if (hotelServiceRepository.existsById(id)) {
            hotelServiceRepository.deleteById(id);
            return true;
        }
        return false;
    }

    private HotelServiceResponse mapToResponse(HotelService service) {
        return new HotelServiceResponse(
                service.getId(),
                service.getName(),
                service.getDescription(),
                service.getPrice(),
                service.getIsAvailable(),
                service.getValidUntil()
        );
    }
}
