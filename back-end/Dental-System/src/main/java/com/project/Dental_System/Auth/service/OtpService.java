package com.project.Dental_System.Auth.service;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.OtpRequestDto;
import com.project.Dental_System.Auth.exception.InvalidCredentialsException;
import com.project.Dental_System.Auth.exception.InvalidInputException;
import com.project.Dental_System.Auth.model.OtpToken;
import com.project.Dental_System.Auth.repository.OtpTokenRepository;
import com.project.Dental_System.Auth.util.UserValidationUtil;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.security.SecureRandom;
import java.time.LocalDateTime;
/**
 * OtpService
 * Handles OTP generation, validation, and expiration for secure mobile login.
 *
 * Key Responsibilities:
 * - Generate time-sensitive OTPs.
 * - Validate OTPs against stored records.
 * - Remove expired OTPs from the database.
 */

@Slf4j
@Service
public class OtpService {

    private static final SecureRandom secureRandom = new SecureRandom();
    private final UserValidationUtil userValidationUtil;
    private final OtpTokenRepository otpTokenRepository;

    public OtpService( UserValidationUtil userValidationUtil,
                       OtpTokenRepository otpTokenRepository) {
        this.userValidationUtil = userValidationUtil;

        this.otpTokenRepository = otpTokenRepository;
    }


    /**
     * Generates a secure OTP for a given mobile number.
     *
     * @param dto which has The mobile number for which the OTP is generated.
     * @return The generated OTP as a string.
     */

    @Transactional
    public ApiResponse generateOtp(OtpRequestDto dto) {
        // Validate the mobile number exists in the User table
        log.info("Requesting OTP with mobileNo " +dto.getMobileNo());
        userValidationUtil.validateUserByMobile(dto.getMobileNo());
        // Generate a secure 4-digit OTP
        String otp = String.format("%04d", secureRandom.nextInt(10000));

        // Delete any existing OTP for the mobile number
        otpTokenRepository.deleteByMobileNo(dto.getMobileNo());

        // Save the new OTP
        OtpToken otpToken = new OtpToken();
        otpToken.setMobileNo(dto.getMobileNo());
        otpToken.setOtp(otp);
        otpToken.setExpiration(LocalDateTime.now().plusMinutes(5)); // OTP valid for 5 minutes
        otpTokenRepository.save(otpToken);
        log.info("successfully otp generated for mobile no"+dto.getMobileNo());
        //sending otp to user mobile

        return new ApiResponse("otp generated successfully! It will expire in 5 minutes",true,otp) ;
    }

    /**
     * Validates an OTP for a specific mobile number.
     *
     * @param mobileNo The mobile number for which the OTP is validated.
     * @param otp The OTP to validate.
     */


    @Transactional
    public void validateOtp(String mobileNo, String otp) {
        // Retrieve the OTP token by mobile number
        OtpToken otpToken = otpTokenRepository.findByMobileNo(mobileNo)
                .orElseThrow(() -> new InvalidCredentialsException("Wrong Otp"));

        // Check if the OTP has expired
        if (otpToken.getExpiration().isBefore(LocalDateTime.now())) {
            otpTokenRepository.delete(otpToken);
            throw new InvalidCredentialsException("OTP has expired");
        }

        // Validate the OTP value
        if (!otpToken.getOtp().equals(otp)) {
            throw new InvalidCredentialsException("Invalid OTP");
        }

        // Delete OTP after successful validation
        otpTokenRepository.delete(otpToken);
    }


}
