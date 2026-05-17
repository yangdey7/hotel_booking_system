package com.hbs.backend.dto;

import lombok.Data;

@Data
public class StaffLoginRequest {
    private String email;
    private String password;
}
