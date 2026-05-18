package com.project.Dental_System.notification.model;

import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.dental.model.Patient;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "notifications")
@Data
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", referencedColumnName = "id", nullable = false, unique = true)
    private Patient patient;

    @Column(name = "admin_status", nullable = false)
    private String adminStatus="UNREAD"; // UNREAD, READ, CLEARED

    @Column(name = "radiologist_status", nullable = false)
    private String radiologistStatus="UNREAD";

    @Column(name = "clinic_status", nullable = false)
    private String clinicStatus="UNREAD";


}