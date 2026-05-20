package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {
    private String error;
    
    /*
    public ErrorResponse(String error) {
        this.error = error;
    }
    */
}
