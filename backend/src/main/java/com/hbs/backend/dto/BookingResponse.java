package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private String bookingId;
    private String guestName;
    private String guestEmail;
    private String guestPhone;
    private String roomId;
    private String roomNumber;
    private String roomType;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;

    private Double basePrice;
    private Double totalPrice;
    private List<ServiceSummary> services;

    private String status;
    private String paymentStatus;
    private String message;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ServiceSummary {
        private String id;
        private String name;
        private Double price;
    }
}
