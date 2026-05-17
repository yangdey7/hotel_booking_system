package com.hbs.backend.state;

import com.hbs.backend.context.BookingContext;
import org.springframework.stereotype.Component;

/**
 * Terminal state when booking is canceled.
 * No transitions allowed from this state.
 */
@Component("CANCELED")
public class CanceledState implements BookingState {

    @Override
    public void confirm(BookingContext context) {
        throw new IllegalStateException("Cannot confirm a canceled booking.");
    }

    @Override
    public void checkIn(BookingContext context) {
        throw new IllegalStateException("Cannot check-in to a canceled booking.");
    }

    @Override
    public void checkout(BookingContext context) {
        throw new IllegalStateException("Cannot complete a canceled booking.");
    }

    @Override
    public void cancel(BookingContext context) {
        throw new IllegalStateException("Booking is already canceled.");
    }

    @Override
    public void markAsPaid(BookingContext context) {
        throw new IllegalStateException("Cannot mark payment as paid for a canceled booking.");
    }

    @Override
    public String getStateName() {
        return "CANCELED";
    }

    @Override
    public boolean canModify() {
        return false;
    }
}
