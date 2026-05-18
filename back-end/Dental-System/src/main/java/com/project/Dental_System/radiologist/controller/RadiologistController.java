package com.project.Dental_System.radiologist.controller;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.util.JwtUtil;
import com.project.Dental_System.radiologist.dto.AssignedCaseDto;
import com.project.Dental_System.radiologist.dto.ReportRequestDto;
import com.project.Dental_System.radiologist.service.RadiologistService;

import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller for radiologist-related actions, such as fetching assigned cases.
 */
@Slf4j
@RestController
@RequestMapping("/api/radiologist")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class RadiologistController {

    private final RadiologistService radiologistService;
    private final JwtUtil jwtUtil;

    public RadiologistController(RadiologistService radiologistService, JwtUtil jwtUtil) {
        this.radiologistService = radiologistService;
        this.jwtUtil = jwtUtil;
    }

    /**
     * Retrieves all cases assigned to the logged-in radiologist.
     */
    @GetMapping("/getAssignedCases")
    public ResponseEntity<ApiResponse> getAssignedCases(@CookieValue("accessToken") String accessToken) {
        // Extract email from access token
        String email = jwtUtil.extractEmail(accessToken);

        // Fetch radiologist ID using email
        Long radiologistId = radiologistService.getRadiologistIdByEmail(email);

        // Get assigned cases
        List<AssignedCaseDto> assignedCases = radiologistService.getAssignedCases(radiologistId);

        if (assignedCases.isEmpty()) {
            return ResponseEntity.ok(new ApiResponse("No assigned cases found", false, null));
        }
        return ResponseEntity.ok(new ApiResponse("Assigned cases retrieved successfully", true, assignedCases));
    }

  /**
     * API for generating a radiology report in PDF format.
     * 
     * @param accessToken The accessToken extracted from cookies.
     * @param reportDto   The data required to generate the report.
     * @return ResponseEntity with success message or error details.
     */
    @PostMapping("/generateReport")
    public ResponseEntity<ApiResponse> generateReport(
            @CookieValue("accessToken") String accessToken,@Valid
            @RequestBody ReportRequestDto reportDto) {

        String email = jwtUtil.extractEmail(accessToken);
        Long radiologistId = radiologistService.getRadiologistIdByEmail(email);

        try {
            String reportPath = radiologistService.generateReport(radiologistId, reportDto);
            return ResponseEntity.ok(new ApiResponse("Report generated successfully!", true, reportPath));
        } catch (Exception e) {
            log.error("Error generating report: {}", e.getMessage());
            return ResponseEntity.badRequest().body(new ApiResponse("Failed to generate report", false, null));
        }
    }

}
