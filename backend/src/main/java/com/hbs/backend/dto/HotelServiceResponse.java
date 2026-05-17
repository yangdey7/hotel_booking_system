package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HotelServiceResponse {
    private String id;
    private String name;
    private String description;
    private Double price;
    private boolean isAvailable;
    private LocalDate validUntil;
}
