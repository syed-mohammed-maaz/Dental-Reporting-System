package com.project.Dental_System.Auth.service;


import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.PasswordResetDto;
import com.project.Dental_System.Auth.dto.PasswordResetRequestDto;
import com.project.Dental_System.Auth.exception.InvalidInputException;
import com.project.Dental_System.Auth.model.PasswordReset;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.PasswordResetRepository;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.Auth.util.EmailUtil;
import com.project.Dental_System.Auth.util.GenerateToken;
import com.project.Dental_System.Auth.util.UserValidationUtil;
import com.project.Dental_System.Auth.exception.TokenExpiredException;
import jakarta.mail.MessagingException;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

/**
 * PasswordResetService
 * Manages password reset workflows, including token generation and validation.
 *
 * Key Responsibilities:
 * - Generate secure password reset tokens.
 * - Validate and process password reset requests.
 * - Remove used or expired tokens.
 */


@Slf4j
@Service
public class PasswordResetService {

    private final EmailUtil emailUtil;
    private final UserValidationUtil userValidationUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final GenerateToken tokenUtil;
    private final PasswordResetRepository passwordResetRepository;

    public PasswordResetService(EmailUtil emailUtil, UserValidationUtil userValidationUtil, UserRepository userRepository,
                                PasswordEncoder passwordEncoder, GenerateToken tokenUtil, PasswordResetRepository passwordResetRepository) {
        this.emailUtil = emailUtil;
        this.userValidationUtil = userValidationUtil;
        this.userRepository = userRepository;

        this.passwordEncoder = passwordEncoder;
        this.tokenUtil = tokenUtil;
        this.passwordResetRepository = passwordResetRepository;
    }


    /**
     * Initiates the password reset process for a user.
     *
     * @param requestDto which contains The email address of the user requesting a reset.
     * @return ApiResponse indicating success or failure of the request.
     */

    @Transactional
    public ApiResponse requestPasswordReset(PasswordResetRequestDto requestDto) {
        User user = userValidationUtil.validateUserByEmail(requestDto.getEmail());

        // Remove existing token if it exists
        passwordResetRepository.deleteByUserId(user.getId());

        String token = tokenUtil.generateSecureToken(32);
        PasswordReset resetToken = new PasswordReset();
        resetToken.setUser(user);
        resetToken.setToken(token);
        resetToken.setExpiration(LocalDateTime.now().plusMinutes(15));
//       resetToken.setExpiration(LocalDateTime.now().plusHours(1)); // Token valid for 1 hour
        passwordResetRepository.save(resetToken);


        // Send email with reset link
        try {
            String resetLink = "http://localhost:3000/reset-password?token=" + token;
            emailUtil.sendEmail(user.getEmail(), "Password Reset Request",
                    "<p>Click the link below to reset your password:</p>" +
                            "<a href='" + resetLink + "'>Reset Password</a>");
        } catch (MessagingException e) {
            log.error("Failed to send password reset email: {}", e.getMessage());
            throw new RuntimeException("Failed to send email");
        }

        log.info("Password reset token generated for email: {}", requestDto.getEmail());
        return new ApiResponse("Reset token generated successfully", true, token);
    }


    /**
     * Resets the user's password using a valid token.
     *
     * @param requestDto contains reset token and The new password .
     * @return ApiResponse indicating success or failure of the reset.
     */


@Transactional
    public ApiResponse resetPassword(PasswordResetDto requestDto) {

        PasswordReset resetToken = passwordResetRepository.findByToken(requestDto.getToken())
                .orElseThrow(() -> new TokenExpiredException("Invalid or expired token!"));

        // Check if the token has expired
        if (resetToken.getExpiration().isBefore(LocalDateTime.now())) {
                passwordResetRepository.delete(resetToken);
                throw new TokenExpiredException("Token has expired!");
            }


        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(requestDto.getNewPassword()));
        userRepository.save(user);

        // Detach or remove the association
        // resetToken.setUser(null); // Break reference to avoid persistence issues
        passwordResetRepository.delete(resetToken); // Invalidate the token after use


        log.info("Password reset successfully for user: {}", user.getEmail());
        return new ApiResponse("Password reset successfully", true);
    }



}
