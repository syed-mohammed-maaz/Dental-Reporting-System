package com.project.Dental_System.Auth.service;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.EmailLoginDto;
import com.project.Dental_System.Auth.dto.MobileLoginDto;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.RefreshTokenRepository;
import com.project.Dental_System.Auth.util.JwtUtil;
import com.project.Dental_System.Auth.util.UserValidationUtil;
import com.project.Dental_System.Auth.exception.InvalidCredentialsException;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Map;

/**
 * LoginService
 * Manages user login processes, including email and mobile-based login.
 *
 * Key Responsibilities:
 * - Authenticate users based on credentials.
 * - Generate and manage access and refresh tokens.
 * - Ensure proper validation and exception handling.
 */

@Slf4j
@Service
public class LoginService {

    private final OtpService otpService;
    private final RefreshTokenRepository refreshTokenRepository;
    private final RefreshTokenService refreshTokenService;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final UserValidationUtil userValidationUtil;

    public LoginService(OtpService otpService, RefreshTokenRepository refreshTokenRepository, RefreshTokenService refreshTokenService, JwtUtil jwtUtil, PasswordEncoder passwordEncoder,
                        UserValidationUtil userValidationUtil) {
        this.otpService = otpService;
        this.refreshTokenRepository = refreshTokenRepository;
        this.refreshTokenService = refreshTokenService;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
        this.userValidationUtil = userValidationUtil;
    }
    public ApiResponse getUserInfo(String accessToken){
        jwtUtil.isTokenValid(accessToken);
        String role=jwtUtil.extractRole(accessToken);

        return new ApiResponse(role,true);
    }

    /**
     * Authenticates a user using email and password.
     *
     * @param loginDto The data transfer object containing email login details.
     * @return ApiResponse containing access and refresh tokens.
     */



    @Transactional
    public ApiResponse loginWithEmail(EmailLoginDto loginDto) {

        log.info("Attempting login with email: {}", loginDto.getEmail());
        User user = userValidationUtil.validateUserByEmail(loginDto.getEmail());


        if (!passwordEncoder.matches(loginDto.getPassword(), user.getPassword())) {
            log.error("Invalid password for email: {}", loginDto.getEmail());
            throw new InvalidCredentialsException("Invalid email or password");
        }

        // Invalidate existing refresh token
        refreshTokenRepository.deleteByUserId(user.getId());

        String accessToken = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        String refreshToken = refreshTokenService.createRefreshToken(user.getId()).getToken();
        log.info("Login successful for email: {}", loginDto.getEmail());

        // Return response in ApiResponse format
        Map<String, Object> responseData = Map.of(
                "accessToken", accessToken,
                "refreshToken", refreshToken,
                "email", user.getEmail(),
                "role", user.getRole()
        );

        return new ApiResponse("Login successful!", true, responseData);

    }

    /**
     * Authenticates a user using mobile number and OTP.
     *
     * @param loginDto The data transfer object containing mobile login details.
     * @return ApiResponse containing access and refresh tokens.
     */


    @Transactional
    public ApiResponse loginWithMobile(MobileLoginDto loginDto) {
        log.info("Attempting login with mobile number: {}", loginDto.getMobileNo());
        User user = userValidationUtil.validateUserByMobile(loginDto.getMobileNo());


        // Validate OTP
        otpService.validateOtp(loginDto.getMobileNo(), loginDto.getOtp());


        // Invalidate existing refresh token
        refreshTokenRepository.deleteByUserId(user.getId());

        // Generate tokens
        String accessToken = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        String refreshToken = refreshTokenService.createRefreshToken(user.getId()).getToken();

        log.info("Login successful for mobile number: {}", loginDto.getMobileNo());

        // Return response
        Map<String, Object> responseData = Map.of(
                "accessToken", accessToken,
                "refreshToken", refreshToken,
                "email", user.getEmail(),
                "role", user.getRole()
        );

        return new ApiResponse("Login successful!", true, responseData);
    }




}
