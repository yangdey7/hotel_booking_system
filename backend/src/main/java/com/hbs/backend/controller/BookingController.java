package com.hbs.backend.controller;

import com.hbs.backend.dto.BookingRequest;
import com.hbs.backend.dto.BookingResponse;
import com.hbs.backend.dto.StateTransitionResponse;
import com.hbs.backend.model.Booking; // Included for type clarity, but usually only DTOs are exposed
import com.hbs.backend.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = {"http://localhost:3000"})
public class BookingController {

    @Autowired
    private BookingService bookingService;

    /**
     * Create a new booking
     * POST /api/bookings
     */
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody BookingRequest request) {
        try {
            BookingResponse response = bookingService.createBooking(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error creating booking: " + e.getMessage());
        }
    }

    /**
     * Get all bookings
     * GET /api/bookings
     */
    @GetMapping
    public ResponseEntity<List<BookingResponse>> getAllBookings() {
        List<BookingResponse> bookings = bookingService.getAllBookingResponses();
        return ResponseEntity.ok(bookings);
    }

    /**
     * Get booking by ID (Returns BookingResponse DTO for frontend consistency)
     * GET /api/bookings/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getBookingById(@PathVariable String id) {
        try {
            // Updated to return DTO for consistent data structure on frontend
            BookingResponse response = bookingService.getBookingResponseById(id);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    /**
     * Confirm a booking (PENDING -> CONFIRMED)
     * PUT /api/bookings/{id}/confirm
     */
    @PutMapping("/{id}/confirm")
    public ResponseEntity<?> confirmBooking(@PathVariable String id) {
        try {
            StateTransitionResponse response = bookingService.confirmBooking(id);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    /**
     * Check-in a booking (CONFIRMED -> CHECKED_IN)
     * PUT /api/bookings/{id}/checkin
     */
    @PutMapping("/{id}/checkin")
    public ResponseEntity<?> checkInBooking(@PathVariable String id) {
        try {
            StateTransitionResponse response = bookingService.checkInBooking(id);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    /**
     * Complete a booking (CHECKED_IN -> CHECKED_OUT)
     * PUT /api/bookings/{id}/checkout
     */
    @PutMapping("/{id}/checkout")
    public ResponseEntity<?> completeBooking(@PathVariable String id) {
        try {
            StateTransitionResponse response = bookingService.checkoutBooking(id);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    /**
     * Cancel a booking (PENDING/CONFIRMED/CHECKED_IN -> CANCELED)
     * PUT /api/bookings/{id}/cancel
     */
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable String id) {
        try {
            StateTransitionResponse response = bookingService.cancelBooking(id);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    /**
     * Mark payment as paid for a booking
     * PUT /api/bookings/{id}/payment/paid
     */
    @PutMapping("/{id}/payment/paid")
    public ResponseEntity<?> markPaymentAsPaid(@PathVariable String id) {
        try {
            StateTransitionResponse response = bookingService.markPaymentAsPaid(id);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
}