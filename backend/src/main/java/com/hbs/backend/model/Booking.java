package com.hbs.backend.model;

import com.hbs.backend.decorator.BaseRoomBookingCost;
import com.hbs.backend.decorator.BookingCost;
import com.hbs.backend.decorator.HotelServiceCostDecorator;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "bookings")
public class Booking {
    @Id
    private String bookingId;

    private String userId;

    private String guestName;
    private String guestEmail;
    private String guestPhone;

    @DBRef
    private Room room;

    private String roomId;

    private LocalDate checkInDate;
    private LocalDate checkOutDate;

    private Double basePrice;

    private Double totalPrice;

    private String status = "PENDING";
    private String paymentStatus = "UNPAID";

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @DBRef
    private List<HotelService> services = new ArrayList<>();

    /**
     * Custom setter that triggers total price recalculation
     * when the initial list of services is set during creation.
     */
    public void setServices(List<HotelService> services) {
        this.services = services;
        calculateTotal();
    }

    /**
     * This method is now only used internally by setServices or
     * by the staff endpoint (which you decided to remove).
     */
    public void addService(HotelService service) {
        if (this.services == null) {
            this.services = new ArrayList<>();
        }
        this.services.add(service);
        calculateTotal();
    }

    public void removeService(HotelService service) {
        if (this.services != null) {
            this.services.remove(service);
            calculateTotal();
        }
    }

    public void calculateTotal() {
        double base = (basePrice != null) ? basePrice : 0.0;

        BookingCost bookingCost = new BaseRoomBookingCost(base);
        if (services != null) {
            for (HotelService service : services) {
                if (service != null) {
                    bookingCost = new HotelServiceCostDecorator(bookingCost, service);
                }
            }
        }

        this.totalPrice = bookingCost.getTotal();
    }


    public void changeStatus(String newStatus) {
        this.status = newStatus;
    }

    public String getBookingID() {
        return bookingId;
    }

}
