package com.hbs.backend.repository;

import com.hbs.backend.model.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional; // Required import for Optional return type

@Repository
public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findAll();

    // FIX: Add this custom finder method
    Optional<Booking> findByBookingId(String bookingId);
}