package com.project.Dental_System.admin.controller;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.admin.dto.*;
import com.project.Dental_System.admin.service.AdminService;
import com.project.Dental_System.admin.service.AdminUserService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@Slf4j
@RestController
@RequestMapping("/api/admin")
public class AdminController {



    private final AdminUserService adminUserService;
    private final AdminService adminService;

    public AdminController( AdminUserService adminUserService, AdminService adminService) {
   
        this.adminUserService = adminUserService;
        this.adminService = adminService;
    }

    /**
     * Retrieves all unassigned patient cases for admin review.
     *
     * @return List of unassigned cases with relevant patient details.
     */
    @GetMapping("/getCases")
    public ResponseEntity<ApiResponse> getCasesController() {
        List<PatientResponseDto> cases = adminService.getCases();

        if (cases.isEmpty()) {
            return ResponseEntity.ok(new ApiResponse("No  cases found", false, null));
        }
        return ResponseEntity.ok(new ApiResponse(" Cases retrieved successfully", true, cases));
    }


    

    /**
     * Fetches a list of all radiologists available in the system.
     *
     * @return List of radiologists with their details.
     */
    @GetMapping("/getRadiologists")
    public ResponseEntity<ApiResponse> getRadiologists() {
        List<RadiologistDto> radiologists = adminService.getAllRadiologists();
        return ResponseEntity.ok(new ApiResponse("Radiologists fetched successfully", true, radiologists));
    }

    /**
     * Assigns a patient case to a radiologist.
     *
     * @param patientId     The ID of the patient whose case is to be assigned.
     * @param radiologistId The ID of the radiologist to whom the case is assigned.
     * @return Success or error response message.
     */
    @PostMapping("/assignCase")
    public ResponseEntity<ApiResponse> assignCase(@RequestParam Long patientId, @RequestParam Long radiologistId) {
        try {
            String message = adminService.assignCaseToRadiologist(patientId, radiologistId);
            return ResponseEntity.ok(new ApiResponse(message, true, null));
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.ok(new ApiResponse(e.getMessage(), false, null));
        }
    }



    /**
     * Fetches all users along with their role-based details.
     */
    @GetMapping("/getAllUsers")
    public ResponseEntity<ApiResponse> getAllUsers() {
        List<UserResponseDto> users = adminUserService.getAllUsers();
        return ResponseEntity.ok(new ApiResponse("Users retrieved successfully", true, users));
    }

    /**
     * Deletes a user based on userId.
     * Admins cannot delete other Admins.
     */
    @DeleteMapping("/deleteUser/{userId}")
    public ResponseEntity<ApiResponse> deleteUser(@PathVariable Long userId) {
        try {
            String message = adminUserService.deleteUser(userId);
            return ResponseEntity.ok(new ApiResponse(message, true, null));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage(), false, null));
        }
    }

    /**
     * Updates user details.
     * Ensures email & mobile are unique and prevents Admin/Admin updates.
     */
    @PutMapping("/updateUser/{userId}")
    public ResponseEntity<ApiResponse> updateUser(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateUserDto updateUserDto) {
        try {
            String message = adminUserService.updateUser(userId, updateUserDto);
            return ResponseEntity.ok(new ApiResponse(message, true, null));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage(), false, null));
        }
    }

    /**
     * Creates a new admin user.
     * Only existing admins can create a new admin.
     */
    @PostMapping("/createAdmin")
    public ResponseEntity<ApiResponse> createAdmin(@Valid @RequestBody CreateAdminDto createAdminDto) {
        try {
            String message = adminUserService.createAdmin(createAdminDto);
            return ResponseEntity.ok(new ApiResponse(message, true, null));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new ApiResponse(e.getMessage(), false, null));
        }
    }
}
