package com.hbs.backend.validation.booking;

import com.hbs.backend.dto.BookingRequest;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(10)
public class GuestDetailsValidationHandler extends AbstractBookingValidationHandler {

    @Override
    public void handle(BookingValidationContext context) {
        BookingRequest request = context.getRequest();

        if (request == null) {
            throw new IllegalArgumentException("Booking request is required.");
        }

        if (isBlank(request.getGuestName())) {
            throw new IllegalArgumentException("Guest name is required.");
        }

        if (isBlank(request.getGuestEmail())) {
            throw new IllegalArgumentException("Guest email is required.");
        }

        if (isBlank(request.getGuestPhone())) {
            throw new IllegalArgumentException("Guest phone is required.");
        }

        handleNext(context);
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
