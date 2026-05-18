package com.project.Dental_System.Auth.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
/**
 * PasswordReset
 * Represents the password reset token entity, linked to a specific user.
 *
 * Key Responsibilities:
 * - Store the reset token and its expiration time.
 * - Establish a one-to-one relationship with the User entity.
 * - Ensure secure password reset workflows.
 */

@Entity
@Table(name = "password_reset_tokens", indexes = {
        @Index(name = "idx_password_reset_tokens_token", columnList = "token")
})
@Data
public class PasswordReset  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, unique = true)
    private String token;

    @Column(nullable = false)
    private LocalDateTime expiration;
}

