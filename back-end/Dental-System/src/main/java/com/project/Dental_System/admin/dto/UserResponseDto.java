package com.project.Dental_System.admin.dto;

import lombok.Data;

/**
 * DTO for returning user details in the admin panel.
 */
@Data
public class UserResponseDto {
    private Long id;
    private String email;
    private String mobileNo;
    private String role;
    private String name; // Can be clinic name or radiologist name
}
