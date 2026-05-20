package com.hbs.backend.util;

// Enum to define the services and their costs (used in Decorators and logic)
public enum ServiceType {
    BREAKFAST("Breakfast Package", 20.00),
    SPA("Spa Access", 35.00),
    LATE_CHECKOUT("Late Checkout", 45.00);

    private final String description;
    private final double cost;

    ServiceType(String description, double cost) {
        this.description = description;
        this.cost = cost;
    }

    public String getDescription() {
        return description;
    }

    public double getCost() {
        return cost;
    }
}