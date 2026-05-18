package com.project.Dental_System.notification.service.implementations;

import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.notification.dto.NotificationDto;
import com.project.Dental_System.notification.model.Notification;
import com.project.Dental_System.notification.repository.NotificationRepository;
import com.project.Dental_System.notification.service.NotificationService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class NotificationServiceImpl implements NotificationService {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public NotificationServiceImpl(UserRepository userRepository, NotificationRepository notificationRepository) {
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    // Called when a new patient is added
    @Override
    public void saveNotification(Patient patient) {
        Notification notification = new Notification();
        notification.setPatient(patient);
        notificationRepository.save(notification);
    }

    // Fetch notifications based on role
    @Override
    public List<NotificationDto> getNotifications(String email, String role) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Notification> notifications = switch (role.toLowerCase()) {
            case "admin" -> notificationRepository.findByAdminStatusNot("CLEARED");
            case "radiologist" -> notificationRepository
                    .findByPatient_AssignedTo_IdAndRadiologistStatusNot(user.getId(), "CLEARED");
            case "user" -> notificationRepository
                    .findByPatient_AssignedBy_IdAndClinicStatusNot(user.getId(), "CLEARED");
            default -> throw new IllegalArgumentException("Invalid role");
        };

        return notifications.stream().map(n -> {
            String status = switch (role.toLowerCase()) {
                case "admin" -> n.getAdminStatus();
                case "radiologist" -> n.getRadiologistStatus();
                case "user" -> n.getClinicStatus();
                default -> "UNREAD";
            };

            Patient p = n.getPatient();

            return new NotificationDto(
                    p.getId(),
                    p.getCenterName(),
                    p.getPatientName(),
                    p.getGender(),
                    p.getEmail(),
                    p.getMobileNo(),
                    p.getPincode(),
                    p.getAge(),
                    p.getAddress(),
                    p.getCaseStatus(),
                    p.getAssignedBy().getEmail(),
                    (p.getAssignedTo() != null) ? p.getAssignedTo().getEmail() : null,
                    status,
                    p.getUpdatedAt()
            );
        }).collect(Collectors.toList());
    }

    // Mark as READ by role
    @Override
    public void markAsRead(String role, Long patientId) {
        Notification notification = notificationRepository.findByPatient_Id(patientId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        switch (role.toLowerCase()) {
            case "admin" -> notification.setAdminStatus("READ");
            case "radiologist" -> notification.setRadiologistStatus("READ");
            case "user" -> notification.setClinicStatus("READ");
            default -> throw new IllegalArgumentException("Invalid role");
        }

        notificationRepository.save(notification);
    }

    // Clear a single notification
    @Override
    public void clearNotification(String role, Long patientId) {
        Notification notification = notificationRepository.findByPatient_Id(patientId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        switch (role.toLowerCase()) {
            case "admin" -> notification.setAdminStatus("CLEARED");
            case "radiologist" -> notification.setRadiologistStatus("CLEARED");
            case "user" -> notification.setClinicStatus("CLEARED");
            default -> throw new IllegalArgumentException("Invalid role");
        }

        // If all 3 statuses are CLEARED, remove the notification
        if (notification.getAdminStatus().equals("CLEARED")
                && notification.getRadiologistStatus().equals("CLEARED")
                && notification.getClinicStatus().equals("CLEARED")) {
            notificationRepository.delete(notification);
        } else {
            notificationRepository.save(notification);
        }
    }

    // Clear all notifications for current role
    @Override
    public void clearAll(String email, String role) {
        User user = userRepository.findByEmail(email)
        .orElseThrow(() -> new RuntimeException("User not found"));

List<Notification> notifications;

switch (role.toLowerCase()) {
    case "admin" -> {
        // Only fetch notifications that are READ (not UNREAD or CLEARED)
        notifications = notificationRepository.findByAdminStatusNot("CLEARED").stream()
                .filter(n -> "READ".equals(n.getAdminStatus()))
                .collect(Collectors.toList());
    }
    case "radiologist" -> {
        notifications = notificationRepository
                .findByPatient_AssignedTo_IdAndRadiologistStatusNot(user.getId(), "CLEARED").stream()
                .filter(n -> "READ".equals(n.getRadiologistStatus()))
                .collect(Collectors.toList());
    }
    case "user" -> {
        notifications = notificationRepository
                .findByPatient_AssignedBy_IdAndClinicStatusNot(user.getId(), "CLEARED").stream()
                .filter(n -> "READ".equals(n.getClinicStatus()))
                .collect(Collectors.toList());
    }
    default -> throw new IllegalArgumentException("Invalid role");
}

for (Notification notification : notifications) {
    switch (role.toLowerCase()) {
        case "admin" -> notification.setAdminStatus("CLEARED");
        case "radiologist" -> notification.setRadiologistStatus("CLEARED");
        case "user" -> notification.setClinicStatus("CLEARED");
    }

    // Delete only if all 3 statuses are CLEARED
    if ("CLEARED".equals(notification.getAdminStatus()) &&
            "CLEARED".equals(notification.getRadiologistStatus()) &&
            "CLEARED".equals(notification.getClinicStatus())) {
        notificationRepository.delete(notification);
    } else {
        notificationRepository.save(notification);
    }
}
    }

    @Override
    public void updateNotification(Patient patient) {
        //get notification row
        Notification notification = notificationRepository.findByPatient_Id(patient.getId())
        .orElseThrow(() -> new RuntimeException("Notification not found"));

        //update all role status to unread
        notification.setAdminStatus("UNREAD");
        notification.setClinicStatus("UNREAD");
        notification.setRadiologistStatus("UNREAD");
        // 💾 Save the changes
        notificationRepository.save(notification);
        
    }
}
