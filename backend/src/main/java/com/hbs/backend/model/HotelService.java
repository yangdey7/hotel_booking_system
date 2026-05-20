package com.hbs.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

/**
 * Entity representing a dynamic, time-sensitive hotel service (e.g., Christmas Dinner, Spa Package).
 * Staff perform CRUD operations on these services.
 */
@Document(collection = "services")
public class HotelService {

    // MongoDB unique identifier
    @Id
    private String id;

    // Display name of the service (e.g., "Christmas Party Night")
    private String name;

    // Detailed description of the service
    private String description;

    // Price of the service
    private double price;

    // Status flag: Staff can quickly enable/disable without deleting
    private boolean isAvailable;

    // Expiry date for limited-time offers
    private LocalDate validUntil;

    // --- Constructors ---

    public HotelService() {
        // Default constructor for MongoDB and Spring
    }

    public HotelService(String name, String description, double price, LocalDate validUntil) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.isAvailable = true; // Default to available on creation
        this.validUntil = validUntil;
    }

    // --- Getters and Setters ---

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public boolean getIsAvailable() { // Use 'getIs' pattern for boolean getter
        return isAvailable;
    }

    public void setIsAvailable(boolean isAvailable) {
        this.isAvailable = isAvailable;
    }

    public LocalDate getValidUntil() {
        return validUntil;
    }

    public void setValidUntil(LocalDate validUntil) {
        this.validUntil = validUntil;
    }
}
