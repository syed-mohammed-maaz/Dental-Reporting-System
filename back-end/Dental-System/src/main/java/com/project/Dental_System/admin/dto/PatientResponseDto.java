package com.project.Dental_System.admin.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class PatientResponseDto {
    private Long patientId;
    private String centerName;
    private String patientName;
    private String gender;
    private String email;
    private String mobileNo;
    private String pincode;
    private int age;
    private String address;
    private String prescriptionUrl;
    
    private String assignedBy; // Clinic Email
    private Long assignedTo; // NULL if unassigned
    private String assignedToEmail; //
    private String caseStatus;
    private LocalDateTime updatedAt;

}
