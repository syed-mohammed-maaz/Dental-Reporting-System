package com.project.Dental_System.Auth.service;

import com.project.Dental_System.Auth.exception.TokenExpiredException;
import com.project.Dental_System.Auth.exception.UserNotFoundException;
import com.project.Dental_System.Auth.model.RefreshToken;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.RefreshTokenRepository;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.Auth.util.GenerateToken;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Optional;
/**
 * RefreshTokenService
 * Manages the lifecycle of refresh tokens, including creation, validation, and revocation.
 *
 * Key Responsibilities:
 * - Generate refresh tokens for authenticated users.
 * - Validate existing tokens and issue new access tokens.
 * - Remove expired or invalid tokens.
 */

@Service
@Slf4j
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;
    private final UserRepository userRepository;
    private final GenerateToken generateToken;


    @Value("${jwt.refresh.expiration}")
    private long refreshTokenExpirationMs;

    public RefreshTokenService(RefreshTokenRepository refreshTokenRepository,
                               UserRepository userRepository, GenerateToken generateToken) {
        this.refreshTokenRepository = refreshTokenRepository;
        this.userRepository = userRepository;
        this.generateToken = generateToken;
    }

    /**
     * Creates a new refresh token for a specific user.
     *
     * @param userId The ID of the user.
     * @return The generated RefreshToken entity.
     */

    public RefreshToken createRefreshToken(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + userId));

        String secureToken = generateToken.generateSecureToken(64); // Generate a secure 64-byte token
        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setToken(secureToken);
        refreshToken.setUser(user);
        refreshToken.setExpiration(LocalDateTime.now().plus(Duration.ofMillis(refreshTokenExpirationMs)));

        return refreshTokenRepository.save(refreshToken);
    }

    /**
     * Validates a refresh token and retrieves the associated user.
     *
     * @param token The refresh token to validate.
     * @return The User entity associated with the valid token.
     */

    public User validateAndReturnUser(String token) {
        RefreshToken refreshToken = refreshTokenRepository.findByToken(token)
                .orElseThrow(() -> new TokenExpiredException("Invalid refresh token"));

        if (refreshToken.getExpiration().isBefore(LocalDateTime.now())) {
            refreshTokenRepository.delete(refreshToken);
            throw new TokenExpiredException("Refresh token has expired!");
        }

        return refreshToken.getUser();
    }

    /**
     * Deletes a refresh token from the database.
     *
     * @param token The refresh token to delete.
     */

    public void deleteRefreshToken(String token) {
        Optional<RefreshToken> refreshToken = refreshTokenRepository.findByToken(token);
        refreshToken.ifPresent(refreshTokenRepository::delete);
    }


}
