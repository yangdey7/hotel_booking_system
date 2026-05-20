// File: com.hbs.backend.dto.RoomRequest.java (FIXED)
// File: com.hbs.backend.dto.RoomRequest.java (FIXED IMPORTS)

package com.hbs.backend.dto;

import lombok.Getter;           // <--- ADD THESE
import lombok.Setter;           // <--- ADD THESE
import lombok.NoArgsConstructor;  // <--- ADD THESE
import lombok.AllArgsConstructor; // <--- ADD THESE

import org.springframework.web.multipart.MultipartFile; // <--- CRUCIAL SPRING IMPORT

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RoomRequest {
    // ... fields ...
    private String roomNumber;
    private String type;
    private Double price;
    private Integer capacity;
    private String detailedDescription;

    private MultipartFile thumbnailImage;
    private List<MultipartFile> images;
}