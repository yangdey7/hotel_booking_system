package com.hbs.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "rooms")
public class Room {
    @Id
    private String roomID;

    @Indexed(unique = true)
    private String roomNumber;

    private String type;
    private Double price;
    private Integer capacity;
    private Boolean isAvailable;

    private List<String> images;

    private String thumbnailImage;

    public String getDetails() {
        return "Room " + roomNumber + " (" + type + ") - $" + price;
    }

    public void updateAvailability(Boolean status) {
        this.isAvailable = status;
    }
}
