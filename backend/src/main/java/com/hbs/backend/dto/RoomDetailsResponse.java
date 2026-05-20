package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RoomDetailsResponse {
    private String roomID;
    private String roomNumber;
    private String type;
    private Double price;
    private Integer capacity;
    private Boolean isAvailable;
    private String thumbnailImage;

    // Heavy data
    private List<String> images;
    private String detailedDescription;
}
