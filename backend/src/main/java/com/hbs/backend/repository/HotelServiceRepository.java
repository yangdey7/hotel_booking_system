package com.hbs.backend.repository;

import com.hbs.backend.model.HotelService;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

// Simple CRUD repository provided by Spring Data MongoDB
public interface HotelServiceRepository extends MongoRepository<HotelService, String> {
    // Custom query to find services that are currently valid
    List<HotelService> findByIsAvailableTrueAndValidUntilGreaterThanEqual(java.time.LocalDate date);
}