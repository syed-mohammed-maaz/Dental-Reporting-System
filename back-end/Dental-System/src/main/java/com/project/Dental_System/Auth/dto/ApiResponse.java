package com.project.Dental_System.Auth.dto;

import org.springframework.core.io.Resource;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class ApiResponse {
    private String message;
    private boolean success;
    private Object  data;


    //constructor for message and status
    public ApiResponse(final String message, final boolean success) {
        this.message = message;
        this.success = success;
        this.data = null;
    }

    //constructor for message
    public ApiResponse(final String message) {
        this.message = message;
        this.success = false; // Default to false
        this.data = null;     // Default value
    }


}
