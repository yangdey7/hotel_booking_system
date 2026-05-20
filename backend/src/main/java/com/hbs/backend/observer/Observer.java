package com.hbs.backend.observer;

import com.hbs.backend.model.Booking;

public interface Observer {
    void update(Booking booking, String eventType);
}