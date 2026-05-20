package com.hbs.backend.context;

import com.hbs.backend.model.Booking;
import com.hbs.backend.state.BookingState;
import com.hbs.backend.state.*;
import com.hbs.backend.service.RoomInventoryService;

// interface for notification
import com.hbs.backend.observer.Observer;
import com.hbs.backend.observer.Subject;

import lombok.Getter;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Getter
public class BookingContext implements Subject {

    private Booking booking;
    private BookingState state;
    private RoomInventoryService roomInventoryService;

    private final Map<String, BookingState> stateMap;
    private final List<Observer> observers = new ArrayList<>();

    public void setState(BookingState newState) {
        this.state = newState;
        this.booking.changeStatus(newState.getStateName());
        notifyObservers("STATUS_CHANGE");
    }

    public void setBooking(Booking booking) {
        this.booking = booking;
    }

    public void setRoomInventoryService(RoomInventoryService roomInventoryService) {
        this.roomInventoryService = roomInventoryService;
    }

    public BookingContext(Booking booking, RoomInventoryService roomInventoryService, Map<String, BookingState> stateMap) {
        this.booking = booking;
        this.roomInventoryService = roomInventoryService;
        this.stateMap = stateMap;
        this.state = getStateFromStatus(booking.getStatus());
    }

    private BookingState getStateFromStatus(String status) {
        return stateMap.getOrDefault(status, stateMap.get("PENDING"));
    }


    @Override
    public void attach(Observer observer) {
        if (!observers.contains(observer)) {
            observers.add(observer);
        }
    }

    @Override
    public void detach(Observer observer) {
        observers.remove(observer);
    }

    @Override
    public void notifyObservers(String eventType) {
        System.out.println("SUBJECT: Notifying " + observers.size() + " observers for event: " + eventType);
        for (Observer observer : observers) {
            observer.update(this.booking, eventType);
        }
    }

    public void confirm() {
        state.confirm(this);
    }

    public void checkIn() {
        state.checkIn(this);
    }

    public void complete() {
        state.checkout(this);
    }

    public void cancel() {
        state.cancel(this);
    }

    public void markAsPaid() {
        state.markAsPaid(this);
    }

    public String getCurrentStateName() {
        return state.getStateName();
    }

    public boolean canModify() {
        return state.canModify();
    }

    public void releaseRoom() {
        if (booking.getRoom() != null) {
            roomInventoryService.releaseRoom(
                    booking.getRoom().getRoomID(),
                    booking.getCheckInDate(),
                    booking.getCheckOutDate()
            );
        }
    }
}