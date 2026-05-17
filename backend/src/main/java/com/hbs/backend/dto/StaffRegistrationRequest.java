package com.hbs.backend.dto;

import lombok.Data;

@Data
public class StaffRegistrationRequest {
    private String name;
    private String email;
    private String password;
}
