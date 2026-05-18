package com.project.Dental_System.Auth.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
/**
 * RefreshToken
 * Represents the refresh token entity, linked to a specific user.
 *
 * Key Responsibilities:
 * - Store the refresh token and its expiration time.
 * - Establish a many-to-one relationship with the User entity.
 * - Facilitate secure token-based authentication workflows.
 */

@Entity
@Table(name = "refresh_tokens", indexes = {
        @Index(name = "idx_refresh_tokens_token", columnList = "token")
})
@Data
public class RefreshToken  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String token;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false,unique=false)
    private User user;

    @Column(nullable = false)
    private LocalDateTime expiration;
}

