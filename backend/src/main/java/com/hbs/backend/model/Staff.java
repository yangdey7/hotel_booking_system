package com.hbs.backend.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "staff")
public class Staff {
    @Id
    private String staffID;
    private String name;
    private String email;
    private String password;
    private String role = "STAFF";

}
