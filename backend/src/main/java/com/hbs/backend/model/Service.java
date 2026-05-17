package com.hbs.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "services")
public class Service {
    @Id
    private String serviceID;
    private String name;
    private Double price;

    public String getDetails() {
        return "Service: " + name + " - $" + price;
    }
}
