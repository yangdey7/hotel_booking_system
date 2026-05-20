package com.hbs.backend.service;

import com.hbs.backend.model.Booking;
import com.hbs.backend.observer.Observer;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class GuestNotificationService implements Observer {

    @Autowired
    private final EmailNotificationService emailService;

    public GuestNotificationService(EmailNotificationService emailService) {
        this.emailService = emailService;
    }

    @Override
    public void update(Booking booking, String eventType) {
        System.out.println("OBSERVER: Notified of event type: " + eventType + " for Booking ID: " + booking.getBookingID());

        switch (eventType) {
            case "STATUS_CHANGE":
                emailService.sendStatusChangeNotification(booking);
                break;
            case "PAYMENT_PAID":
                emailService.sendPaymentConfirmationNotification(booking);
                break;
            default:
                System.out.println("OBSERVER: Unhandled event type: " + eventType);
        }
    }
}