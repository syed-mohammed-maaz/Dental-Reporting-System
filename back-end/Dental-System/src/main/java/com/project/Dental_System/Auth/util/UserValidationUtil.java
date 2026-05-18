package com.project.Dental_System.Auth.util;


import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.Auth.exception.UserNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
/**
 * UserValidationUtil
 * Provides utility methods for validating user-related data.
 *
 * Key Responsibilities:
 * - Validate user existence by email or mobile number.
 * - Throw specific exceptions for invalid or missing users.
 */


@Component
public class UserValidationUtil {

    private final UserRepository userRepository;


    public UserValidationUtil(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Validates user existence by email.
     *
     * @param email The email address to validate.
     * @return The validated User entity.
     * @throws UserNotFoundException if no user is found with the given email.
     */
    public User validateUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found with email: " + email));
    }

    /**
     * Validates user existence by mobile number.
     *
     * @param mobileNo The mobile number to validate.
     * @return The validated User entity.
     * @throws UserNotFoundException if no user is found with the given mobile number.
     */
    public User validateUserByMobile(String mobileNo) {
        return userRepository.findByMobileNo(mobileNo)
                .orElseThrow(() -> new UserNotFoundException("User not found with mobile number: " + mobileNo));
    }
}




