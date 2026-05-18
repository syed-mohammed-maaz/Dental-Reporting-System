package com.project.Dental_System.Auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RadiologistRegistrationDto {

    @NotBlank(message = "Name cannot be blank")
    private String name;

//    @Email(message = "Invalid email format")
    @NotBlank(message = "Email cannot be blank")
    private String email;

    @NotBlank(message = "Mobile number cannot be blank")
//    @Size(min = 10, max = 10, message = "Mobile number must be 10 digits")
    private String mobileNo;

    @NotBlank(message = "Password cannot be blank")
//    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "ProfileType cannot be blank")
    private String profileType;
}
