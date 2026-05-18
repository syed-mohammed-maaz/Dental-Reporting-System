package com.project.Dental_System.Auth.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
/**
 * DentalClinic
 * Represents the dental clinic entity, linked to a specific user.
 *
 * Key Responsibilities:
 * - Store clinic-specific details such as the clinic name.
 * - Establish a one-to-one relationship with the User entity.
 */
@Entity
@Table(name = "dental_clinics")
@Data
@NoArgsConstructor
public class DentalClinic  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "clinic_name", nullable = false)
    private String clinicName;
}


