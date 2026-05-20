package com.hbs.backend.state;

import com.hbs.backend.context.BookingContext;
import org.springframework.stereotype.Component;

/**
 * State when guest has checked in.
 * Allowed transitions: COMPLETED
 */
@Component("CHECKED_IN")
public class CheckedInState implements BookingState {

    @Override
    public void confirm(BookingContext context) {
        throw new IllegalStateException("Booking is already confirmed and guest is checked in.");
    }

    @Override
    public void checkIn(BookingContext context) {
        throw new IllegalStateException("Guest is already checked in.");
    }

    @Override
    public void checkout(BookingContext context) {
        System.out.println("Guest checking out. Moving from CHECKED_IN to COMPLETED.");
        context.setState(context.getStateMap().get("COMPLETED"));
        context.getBooking().setStatus("COMPLETED");
        // Release room inventory
        context.releaseRoom();

        context.notifyObservers("STATUS_CHANGE");
    }

    @Override
    public void cancel(BookingContext context) {
        throw new IllegalStateException("Cannot cancel booking after check-in. Please complete the checkout process.");
    }

    @Override
    public void markAsPaid(BookingContext context) {
        System.out.println("Payment received for booking in CHECKED_IN state.");
        context.getBooking().setPaymentStatus("PAID");

        context.notifyObservers("PAYMENT_PAID");
    }

    @Override
    public String getStateName() {
        return "CHECKED_IN";
    }

    @Override
    public boolean canModify() {
        return false; // Cannot modify after check-in
    }
}
