package com.hbs.backend.state;

import com.hbs.backend.context.BookingContext;
import org.springframework.stereotype.Component;

@Component("COMPLETED")
public class CheckedoutState implements BookingState {

    @Override
    public void confirm(BookingContext context) {
        throw new IllegalStateException("Cannot confirm a completed booking.");
    }

    @Override
    public void checkIn(BookingContext context) {
        throw new IllegalStateException("Cannot check-in to a completed booking.");
    }

    @Override
    public void checkout(BookingContext context) {
        throw new IllegalStateException("Booking is already completed.");
    }

    @Override
    public void cancel(BookingContext context) {
        throw new IllegalStateException("Cannot cancel a completed booking.");
    }

    @Override
    public void markAsPaid(BookingContext context) {
        System.out.println("Payment received for booking in COMPLETED state.");
        context.getBooking().setPaymentStatus("PAID");

        context.notifyObservers("PAYMENT_PAID");
    }

    @Override
    public String getStateName() {
        return "COMPLETED";
    }

    @Override
    public boolean canModify() {
        return false;
    }
}
