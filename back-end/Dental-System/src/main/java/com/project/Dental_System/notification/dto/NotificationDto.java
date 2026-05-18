package com.project.Dental_System.notification.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor

public class NotificationDto {

    private Long patientId;
    private String centerName;
    private String patientName;
    private String gender;
    private String email;
    private String mobileNo;
    private String pincode;
    private Integer age;
    private String address;
    private String caseStatus;
    private String assignedBy;
    private String assignedTo;
    private String notificationStatus;
    private LocalDateTime updatedAt;
}
