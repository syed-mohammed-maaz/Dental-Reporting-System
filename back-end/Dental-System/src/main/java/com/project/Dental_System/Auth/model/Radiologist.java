package com.project.Dental_System.Auth.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
/**
 * Radiologist
 * Represents the radiologist entity, linked to a specific user.
 *
 * Key Responsibilities:
 * - Store radiologist-specific details such as name.
 * - Establish a one-to-one relationship with the User entity.
 */
@Entity
@Table(name = "radiologists")
@Data
@NoArgsConstructor
public class Radiologist  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String profileType;

}


