package com.hbs.backend.decorator;

public class BaseRoomBookingCost implements BookingCost {

    private final double basePrice;

    public BaseRoomBookingCost(double basePrice) {
        this.basePrice = basePrice;
    }

    @Override
    public double getTotal() {
        return basePrice;
    }
}
