package com.hbs.backend.decorator;

import com.hbs.backend.model.HotelService;

public class HotelServiceCostDecorator extends BookingCostDecorator {

    private final HotelService service;

    public HotelServiceCostDecorator(BookingCost bookingCost, HotelService service) {
        super(bookingCost);
        this.service = service;
    }

    @Override
    public double getTotal() {
        return bookingCost.getTotal() + service.getPrice();
    }
}
