package com.project.Dental_System.notification.controller;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.util.JwtUtil;
import com.project.Dental_System.notification.dto.NotificationDto;
import com.project.Dental_System.notification.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@Slf4j
public class NotificationController {

    private final NotificationService notificationService;
    private final JwtUtil jwtUtil;

    public NotificationController(NotificationService notificationService, JwtUtil jwtUtil) {
        this.notificationService = notificationService;
        this.jwtUtil = jwtUtil;
    }

    // Get all notifications for current role
    @GetMapping("/getNotifications")
    public ResponseEntity<ApiResponse> getNotifications(@CookieValue("accessToken") String token) {
        String email = jwtUtil.extractEmail(token);
        String role = jwtUtil.extractRole(token);
        List<NotificationDto> notifications = notificationService.getNotifications(email, role);
        return ResponseEntity.ok(new ApiResponse("Notifications fetched successfully", true, notifications));
    }

    // Mark one as read
    @PutMapping("/mark-as-read")
    public ResponseEntity<ApiResponse> markAsRead(@CookieValue("accessToken") String token,
                                                  @RequestParam Long patientId) {
        String role = jwtUtil.extractRole(token);
        notificationService.markAsRead(role, patientId);
        return ResponseEntity.ok(new ApiResponse("Marked as read", true));
    }

    // Clear one notification
    @PutMapping("/clear")
    public ResponseEntity<ApiResponse> clear(@CookieValue("accessToken") String token,
                                             @RequestParam Long patientId) {
        String role = jwtUtil.extractRole(token);
        notificationService.clearNotification(role, patientId);
        return ResponseEntity.ok(new ApiResponse("Notification cleared", true));
    }

    // Clear all notifications for current role
    @PutMapping("/clear-all")
    public ResponseEntity<ApiResponse> clearAll(@CookieValue("accessToken") String token) {
        String email = jwtUtil.extractEmail(token);
        String role = jwtUtil.extractRole(token);
        notificationService.clearAll(email, role);
        return ResponseEntity.ok(new ApiResponse("All cleared for current role", true));
    }
}
