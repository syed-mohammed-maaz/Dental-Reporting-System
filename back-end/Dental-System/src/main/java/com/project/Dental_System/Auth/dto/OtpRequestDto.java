package com.project.Dental_System.Auth.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;


@Data
public class OtpRequestDto {

    @NotBlank(message="enter mobile")
    private String mobileNo;



}
