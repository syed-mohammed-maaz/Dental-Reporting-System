package com.project.Dental_System.dental.controller;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.util.JwtUtil;
import com.project.Dental_System.dental.dto.SubmittedCaseDto;
import com.project.Dental_System.dental.service.ClinicService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@Slf4j
public class ClinicController {

    private final JwtUtil jwtUtil;
    private final ClinicService clinicService;

    public ClinicController(JwtUtil jwtUtil, ClinicService clinicService) {
        this.jwtUtil = jwtUtil;
        this.clinicService = clinicService;
    }

    /**
     * Retrieves all cases assigned by the logged-in dental clinic.
     * 
     */
    @GetMapping("/getSubmittedCases")
    public ResponseEntity<ApiResponse> getSubmittedCases(@CookieValue("accessToken") String accessToken) {
        // Extract email from access token
        String email = jwtUtil.extractEmail(accessToken);

        // Fetch dental clinic ID using email
        Long clinicId = clinicService.getClinicByEmail(email);

        // Get clinic submitted cases
        List<SubmittedCaseDto> submittedCases = clinicService.getSubmittedCases(clinicId);

        if (submittedCases.isEmpty()) {
            return ResponseEntity.ok(new ApiResponse("No clinic submitted cases found", false, null));
        }
        return ResponseEntity.ok(new ApiResponse("Clinic Submitted cases retrieved successfully",
                true, submittedCases));
    }

}
