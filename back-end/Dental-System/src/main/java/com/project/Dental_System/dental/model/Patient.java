package com.project.Dental_System.dental.model;

import com.project.Dental_System.Auth.model.PasswordReset;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.notification.model.Notification;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * Patient Entity
 * Represents a patient record stored in the system.
 *
 * Key Responsibilities:
 * - Stores patient details submitted by dental clinics or radiologists.
 * - Stores only the file path of the prescription (not the actual file).
 * - Includes a timestamp for record-keeping.
 */

@Entity
@Table(name = "patients")
@Data
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String centerName;

    @Column(nullable = false)
    private String patientName;

    @Column(nullable = false)
    private String gender;

    // @Column(nullable = false, unique = true)
    @Column(nullable = false)
    private String email;

    // @Column(nullable = false, unique = true)
    @Column(nullable = false)
    private String mobileNo;

    @Column(nullable = false)
    private String pincode;

    @Column(nullable = false)
    private int age;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String prescriptionPath; // Stores file path

    @Column(nullable = false)
    private String imagePath; // Stores file path

    @Column(name = "updated_at",nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_by", nullable = false, unique = false)
    private User assignedBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to", nullable = true, unique = false)
    private User assignedTo;

    @Column(name = "case_status", nullable = false)
    private String caseStatus = "SUBMITTED"; // Default when uploaded

    @Column(nullable = true)
    private String reportPdfPath; // Stores report pdf path

    @OneToOne(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = true)
    private Notification notification;

}