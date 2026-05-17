package com.hbs.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "room_details")
public class RoomDetails {
    @Id
    private String detailsID;

    private String roomID; // Reference to Room

    // Heavy data stored separately
    private List<String> images;
    private String detailedDescription;

}
