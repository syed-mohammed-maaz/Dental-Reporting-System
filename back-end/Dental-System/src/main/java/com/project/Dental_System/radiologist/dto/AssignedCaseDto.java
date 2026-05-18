package com.project.Dental_System.radiologist.dto;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * DTO for representing assigned cases to radiologists.
 */
@Data
public class AssignedCaseDto {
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
    private String prescriptionUrl; // URL for downloading prescription
    private LocalDateTime updatedAt;
}
