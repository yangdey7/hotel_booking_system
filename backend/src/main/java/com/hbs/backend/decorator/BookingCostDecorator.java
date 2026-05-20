package com.hbs.backend.decorator;

public abstract class BookingCostDecorator implements BookingCost {

    protected final BookingCost bookingCost;

    protected BookingCostDecorator(BookingCost bookingCost) {
        this.bookingCost = bookingCost;
    }
}
