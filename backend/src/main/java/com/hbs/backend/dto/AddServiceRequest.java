package com.hbs.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for staff to request adding a specific service to an existing booking.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AddServiceRequest {
    private String serviceId;
}