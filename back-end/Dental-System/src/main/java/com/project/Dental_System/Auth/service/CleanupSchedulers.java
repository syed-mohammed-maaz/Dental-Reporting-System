package com.project.Dental_System.Auth.service;

import com.project.Dental_System.Auth.model.OtpToken;
import com.project.Dental_System.Auth.repository.OtpTokenRepository;
import com.project.Dental_System.Auth.repository.PasswordResetRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;
/**
 * CleanupSchedulers
 * Scheduled tasks for cleaning up expired or unused tokens and OTPs.
 *
 * Key Responsibilities:
 * - Periodically remove expired refresh tokens and OTPs.
 * - Ensure database hygiene and security compliance.
 */

@Slf4j
@Component
public class CleanupSchedulers {

    private final PasswordResetRepository tokenRepository;
    private final OtpTokenRepository otpTokenRepository;
    public CleanupSchedulers(PasswordResetRepository tokenRepository, OtpTokenRepository otpTokenRepository) {
        this.tokenRepository = tokenRepository;
        this.otpTokenRepository = otpTokenRepository;
    }

    /**
     * Deletes expired tokens from the database.
     * Scheduled to run periodically.
     */

    @Transactional
    @Scheduled(fixedRate = 3600000)
    public void cleanExpiredTokens() {
        int deletedCount = tokenRepository.deleteByExpirationBefore(LocalDateTime.now());
        if (deletedCount > 0) {
            log.info("Deleted {} expired password reset tokens", deletedCount);
        }
    }
    /**
     * Deletes expired OTPs from the database.
     * Scheduled to run periodically.
     */

    @Scheduled(fixedRate = 3600000) // Runs every hour
    public void cleanupExpiredOtps() {
        List<OtpToken> expiredTokens = otpTokenRepository.findAllByExpirationBefore(LocalDateTime.now());
        otpTokenRepository.deleteAll(expiredTokens);
    }


}
