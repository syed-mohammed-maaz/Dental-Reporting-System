package com.project.Dental_System.Auth.controller;


import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.DentalClinicRegistrationDto;
import com.project.Dental_System.Auth.dto.RadiologistRegistrationDto;
import com.project.Dental_System.Auth.service.RegistrationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
/**
 * RegistrationController
 * Handles API endpoints for user registration workflows.
 *
 * Key Responsibilities:
 * - Register new users as dental clinics or radiologists.
 * - Validate registration data and manage role assignments.
 */

@RestController
@RequestMapping("/api/register")
@CrossOrigin(origins = "http://localhost:3000") // Update as per your frontend's URL
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    /**
     * Registers a new dental clinic user.
     *
     * @param dto The data transfer object containing registration details.
     * @return ApiResponse indicating success or failure.
     */

    @PostMapping("/dentalClinic")
    public ResponseEntity<ApiResponse> registerDentalClinicHandler(
            @Valid @RequestBody DentalClinicRegistrationDto dto) {

        ApiResponse response = registrationService.registerDentalClinic(dto);
        return ResponseEntity.ok(response);
    }

    /**
     * Registers a new radiologist user.
     *
     * @param dto The data transfer object containing radiologist details.
     * @return ApiResponse indicating success or failure.
     */

    @PostMapping("/radiologist")
    public ResponseEntity<ApiResponse> registerRadiologistHandler(
            @Valid @RequestBody RadiologistRegistrationDto dto) {

        ApiResponse response = registrationService.registerRadiologist(dto);
        return ResponseEntity.ok(response);
    }


}
