package com.project.Dental_System.Auth.controller;


import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.PasswordResetDto;
import com.project.Dental_System.Auth.dto.PasswordResetRequestDto;
import com.project.Dental_System.Auth.service.PasswordResetService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
/**
 * PasswordResetController
 * Handles API endpoints for password reset workflows.
 *
 * Key Responsibilities:
 * - Initiate password reset requests and validate tokens.
 * - Allow users to reset passwords securely.
 */

@RestController
@RequestMapping("/api/forgot-password")
@CrossOrigin(origins = "http://localhost:3000")
public class PasswordResetController {


    private final PasswordResetService forgotPasswordService;

    public PasswordResetController(PasswordResetService forgotPasswordService) {
        this.forgotPasswordService = forgotPasswordService;
    }

    /**
     * Initiates a password reset request for a user.
     *
     * @param dto contiins The user's email address.
     * @return ApiResponse indicating success or failure of the request.
     */

    @PostMapping("/request")
    public ResponseEntity<ApiResponse> requestPasswordResetHandler( @Valid @RequestBody PasswordResetRequestDto dto) {
        ApiResponse response = forgotPasswordService.requestPasswordReset(dto);
        return ResponseEntity.ok(response);

    }

    /**
     * Resets a user's password using a valid reset token.
     *
     * @param dto The data transfer object containing reset details.
     * @return ApiResponse indicating success or failure of the reset.
     */

    @PostMapping("/reset")
    public ResponseEntity<ApiResponse> resetPasswordHandler(@Valid @RequestBody PasswordResetDto dto) {
        ApiResponse response = forgotPasswordService.resetPassword(dto);
        return ResponseEntity.ok(response);
    }
}
