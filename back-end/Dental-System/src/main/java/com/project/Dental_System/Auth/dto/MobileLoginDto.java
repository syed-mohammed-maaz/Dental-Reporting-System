package com.project.Dental_System.Auth.dto;


import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MobileLoginDto {

    @NotBlank(message = "Mobile number cannot be blank")
//    @Pattern(regexp = "\\d{10}", message = "Mobile number must be 10 digits")
    private String mobileNo;

    @NotBlank(message = "OTP cannot be blank")
   private String otp;
}

