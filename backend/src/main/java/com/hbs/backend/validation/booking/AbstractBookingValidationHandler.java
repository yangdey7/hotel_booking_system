package com.hbs.backend.validation.booking;

public abstract class AbstractBookingValidationHandler implements BookingValidationHandler {

    private BookingValidationHandler next;

    @Override
    public void setNext(BookingValidationHandler next) {
        this.next = next;
    }

    protected void handleNext(BookingValidationContext context) {
        if (next != null) {
            next.handle(context);
        }
    }
}
