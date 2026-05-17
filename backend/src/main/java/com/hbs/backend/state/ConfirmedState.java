package com.hbs.backend.state;

import com.hbs.backend.context.BookingContext;
import org.springframework.stereotype.Component;

@Component("CONFIRMED")
public class ConfirmedState implements BookingState {

    @Override
    public void confirm(BookingContext context) {
        throw new IllegalStateException("Booking is already confirmed.");
    }

    @Override
    public void checkIn(BookingContext context) {
        System.out.println("Guest checking in. Moving from CONFIRMED to CHECKED_IN.");
        context.setState(context.getStateMap().get("CHECKED_IN"));
        context.getBooking().setStatus("CHECKED_IN");
        context.notifyObservers("STATUS_CHANGE");
    }

    @Override
    public void checkout(BookingContext context) {
        throw new IllegalStateException("Cannot complete from CONFIRMED state. Guest must check-in first.");
    }

    @Override
    public void cancel(BookingContext context) {
        System.out.println("Booking canceled from CONFIRMED state. Refund may apply.");
        context.setState(context.getStateMap().get("CANCELED"));
        context.getBooking().setStatus("CANCELED");
        // Release room inventory
        context.releaseRoom();

        context.notifyObservers("STATUS_CHANGE");
    }

    @Override
    public void markAsPaid(BookingContext context) {
        System.out.println("Payment received for booking in CONFIRMED state.");
        context.getBooking().setPaymentStatus("PAID");

        context.notifyObservers("PAYMENT_PAID");
    }

    @Override
    public String getStateName() {
        return "CONFIRMED";
    }

    @Override
    public boolean canModify() {
        return true;
    }
}
