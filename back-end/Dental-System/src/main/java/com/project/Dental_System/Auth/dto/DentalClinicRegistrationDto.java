package com.project.Dental_System.Auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class DentalClinicRegistrationDto {

    @NotBlank(message = "Clinic name cannot be blank")
    private String clinicName;


    @NotBlank(message = "Email cannot be blank")
    private String email;

    @NotBlank(message = "Mobile number cannot be blank")
    @Size(min = 10, max = 10, message = "Mobile number must be 10 digits")
    private String mobileNo;

    @NotBlank(message = "Password cannot be blank")
//    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;


}
