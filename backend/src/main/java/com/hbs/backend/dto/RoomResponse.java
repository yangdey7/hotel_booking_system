package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RoomResponse {
    private String roomID;
    private String roomNumber;
    private String type;
    private Double price;
    private Integer capacity;
    private Boolean isAvailable;
    private String thumbnailImage;
}
