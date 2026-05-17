package com.hbs.backend.state;

import com.hbs.backend.context.BookingContext;
import org.springframework.stereotype.Component;

@Component("PENDING")
public class PendingState implements BookingState {

    @Override
    public void confirm(BookingContext context) {
        System.out.println("Booking confirmed. Moving from PENDING to CONFIRMED.");
        context.setState(context.getStateMap().get("CONFIRMED"));
        context.getBooking().setStatus("CONFIRMED");
        context.notifyObservers("STATUS_CHANGE");
    }

    @Override
    public void checkIn(BookingContext context) {
        throw new IllegalStateException("Cannot check-in from PENDING state. Please confirm booking first.");
    }

    @Override
    public void checkout(BookingContext context) {
        throw new IllegalStateException("Cannot complete from PENDING state.");
    }

    @Override
    public void cancel(BookingContext context) {
        System.out.println("Booking canceled from PENDING state.");
        context.setState(context.getStateMap().get("CANCELED"));
        context.getBooking().setStatus("CANCELED");
        // Release room inventory
        context.releaseRoom();

        context.notifyObservers("STATUS_CHANGE");
    }

    @Override
    public void markAsPaid(BookingContext context) {
        System.out.println("Payment received for booking in PENDING state.");
        context.getBooking().setPaymentStatus("PAID");
        context.notifyObservers("PAYMENT_PAID");
    }

    @Override
    public String getStateName() {
        return "PENDING";
    }

    @Override
    public boolean canModify() {
        return true;
    }
}
