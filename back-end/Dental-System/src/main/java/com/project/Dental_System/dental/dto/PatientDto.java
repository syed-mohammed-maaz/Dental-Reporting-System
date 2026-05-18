package com.project.Dental_System.dental.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class PatientDto {

    @NotBlank(message = "Center name is required")
    private String centerName;

    @NotBlank(message = "Patient name is required")
    private String patientName;

    @NotBlank(message = "Gender is required")
    private String gender;

    @NotBlank(message = "email is required")
    // @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^\\d{10}$", message = "Mobile number must be 10 digits")
    private String mobileNo;

    @NotNull(message = "Pincode is required")
    @Pattern(regexp = "^\\d{6}$", message = "Pincode must be 6 digits")
    private String pincode;

    @NotNull(message = "Age is required")
    @Min(value = 0, message = "Age must be a positive number")
    private Integer age;

    @NotBlank(message = "Address is required")
    private String address;

    @NotNull(message = "Prescription file is required")
    private MultipartFile prescriptionFile;

    @NotNull(message = "Image file is required")
    private MultipartFile imageFile;


}
