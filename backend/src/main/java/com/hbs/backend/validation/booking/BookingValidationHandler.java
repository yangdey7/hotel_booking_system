package com.hbs.backend.validation.booking;

public interface BookingValidationHandler {
    void setNext(BookingValidationHandler next);

    void handle(BookingValidationContext context);
}
