package com.project.Dental_System.Auth.dto;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PasswordResetDto {
    @NotBlank(message = "Token is mandatory")
    private String token;

    @NotBlank(message = "New password is mandatory")
//    @Size(min = 6, message = "Password must be at least 6 characters long")
    private String newPassword;



}
