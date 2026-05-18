package com.project.Dental_System.Auth.util;

import com.project.Dental_System.Auth.repository.PasswordResetRepository;
import org.springframework.stereotype.Component;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * GenerateToken
 * Utility for generating secure random tokens for OTPs and reset tokens.
 *
 * Key Responsibilities:
 * - Generate cryptographically secure random strings.
 * - Support variable token lengths and encoding formats.
 */

@Component
public class GenerateToken {

    private final PasswordResetRepository tokenRepository;
    private static final SecureRandom secureRandom = new SecureRandom();
    private static final Base64.Encoder base64Encoder = Base64.getUrlEncoder().withoutPadding();

    public GenerateToken(PasswordResetRepository tokenRepository) {
        this.tokenRepository = tokenRepository;


    }

    /**
     * Generates a secure random token of the specified length.
     *
     * @param length The desired length of the token.
     * @return A secure, Base64-encoded token string.
     */

    public String generateSecureToken(int length) {
        byte[] randomBytes = new byte[length];
        secureRandom.nextBytes(randomBytes);
        return base64Encoder.encodeToString(randomBytes);
    }


}


