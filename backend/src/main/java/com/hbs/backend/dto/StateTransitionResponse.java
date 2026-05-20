package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StateTransitionResponse {
    private String bookingId;
    private String previousState;
    private String currentState;
    private String message;
}
