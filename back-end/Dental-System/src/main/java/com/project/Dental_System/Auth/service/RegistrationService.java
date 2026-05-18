package com.project.Dental_System.Auth.service;

import com.project.Dental_System.Auth.dto.ApiResponse;
import com.project.Dental_System.Auth.dto.DentalClinicRegistrationDto;
import com.project.Dental_System.Auth.dto.RadiologistRegistrationDto;
import com.project.Dental_System.Auth.model.DentalClinic;
import com.project.Dental_System.Auth.model.Radiologist;
import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.DentalClinicRepository;
import com.project.Dental_System.Auth.repository.RadiologistRepository;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.Auth.exception.InvalidCredentialsException;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


/**
 * RegistrationService
 * Handles user registration processes for different roles (e.g., Dental Clinic, Radiologist).
 *
 * Key Responsibilities:
 * - Validate registration data.
 * - Save user and role-specific details in the database.
 * - Ensure secure password encoding and role assignment.
 */


@Slf4j
@Service
public class RegistrationService {

    private final UserRepository userRepository;
    private final RadiologistRepository radiologistRepository;
    private final DentalClinicRepository dentalClinicRepository;
    private final PasswordEncoder passwordEncoder;

    public RegistrationService(UserRepository userRepository,
                               RadiologistRepository radiologistRepository,
                               DentalClinicRepository dentalClinicRepository,
                               PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.radiologistRepository = radiologistRepository;
        this.dentalClinicRepository = dentalClinicRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Registers a dental clinic user.
     *
     * @param dto The data transfer object containing registration details.
     * @return ApiResponse indicating success or failure of the operation.
     */

    @Transactional
    public ApiResponse registerDentalClinic(DentalClinicRegistrationDto dto) {

        checkIfUserExists(dto.getEmail(), dto.getMobileNo());

        User user = createUser(dto.getEmail(), dto.getMobileNo(), dto.getPassword(), Role.USER);
        userRepository.save(user);

        DentalClinic clinic = new DentalClinic();
        clinic.setUser(user);
        clinic.setClinicName(dto.getClinicName());
        dentalClinicRepository.save(clinic);

        log.info("Successfully registered Dental Clinic: {}", dto.getClinicName());
        return new ApiResponse("Registration successful for Dental Clinic: " + dto.getClinicName(),
                true);
    }

    /**
     * Registers a radiologist user.
     *
     * @param dto The data transfer object containing radiologist registration details.
     * @return ApiResponse indicating success or failure of the operation.
     */

    @Transactional
    public ApiResponse registerRadiologist(RadiologistRegistrationDto dto) {

        checkIfUserExists(dto.getEmail(), dto.getMobileNo());

        User user = createUser(dto.getEmail(), dto.getMobileNo(), dto.getPassword(), Role.RADIOLOGIST);
        userRepository.save(user);

        Radiologist radiologist = new Radiologist();
        radiologist.setUser(user);
        radiologist.setName(dto.getName());
        radiologist.setProfileType(dto.getProfileType());
        radiologistRepository.save(radiologist);

        log.info("Successfully registered Radiologist: {}", dto.getName());
        return new ApiResponse("Registration successful for Radiologist: " + dto.getName(),
                true);
    }



    private void checkIfUserExists(String email, String mobileNo) {
        if (userRepository.existsByEmail(email)) {
            log.error("Registration failed. Email already exists: {}", email);
            throw new InvalidCredentialsException("Email already registered");
        }
        if (userRepository.existsByMobileNo(mobileNo)) {
            log.error("Registration failed. Mobile number already exists: {}", mobileNo);
            throw new InvalidCredentialsException("Mobile number already registered");
        }
    }



    private User createUser(String email, String mobileNo, String rawPassword, Role role) {
        User user = new User();
        user.setEmail(email);
        user.setMobileNo(mobileNo);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        return user;
    }
}


















//package com.project.Dental_System.Auth.service;
//
//import com.project.Dental_System.Auth.dto.ApiResponse;
//import com.project.Dental_System.Auth.dto.DentalClinicRegistrationDto;
//import com.project.Dental_System.Auth.dto.RadiologistRegistrationDto;
//import com.project.Dental_System.Auth.model.DentalClinic;
//import com.project.Dental_System.Auth.model.Radiologist;
//import com.project.Dental_System.Auth.model.Role;
//import com.project.Dental_System.Auth.model.User;
//import com.project.Dental_System.Auth.repository.DentalClinicRepository;
//import com.project.Dental_System.Auth.repository.RadiologistRepository;
//import com.project.Dental_System.Auth.repository.UserRepository;
//import com.project.Dental_System.Auth.exception.InvalidCredentialsException;
//import jakarta.transaction.Transactional;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.stereotype.Service;
//
//@Slf4j
//@Service
//public class RegistrationService {
//
//
//    private final UserRepository userRepository;
//
//
//    private final RadiologistRepository radiologistRepository;
//
//
//    private final DentalClinicRepository dentalClinicRepository;
//
//
//    private final PasswordEncoder passwordEncoder;
//
//    public RegistrationService(UserRepository userRepository,
//                               RadiologistRepository radiologistRepository,
//                               DentalClinicRepository dentalClinicRepository,
//                               PasswordEncoder passwordEncoder) {
//        this.userRepository = userRepository;
//        this.radiologistRepository = radiologistRepository;
//        this.dentalClinicRepository = dentalClinicRepository;
//        this.passwordEncoder = passwordEncoder;
//    }
//
//    /**
//     * Registers a new Dental Clinic user.
//     */
//    @Transactional
//    public ApiResponse registerDentalClinic(DentalClinicRegistrationDto dto) {
//
//        checkIfUserExists(dto.getEmail(), dto.getMobileNo());
//
//        User user = createUser(dto.getEmail(), dto.getMobileNo(), dto.getPassword(), Role.USER);
//        userRepository.save(user);
//
//        DentalClinic clinic = new DentalClinic();
//        clinic.setUser(user);
//        clinic.setClinicName(dto.getClinicName());
//        dentalClinicRepository.save(clinic);
//
//        log.info("Successfully registered Dental Clinic: {}", dto.getClinicName());
//        return new ApiResponse("Registration successful for Dental Clinic: " + dto.getClinicName(),
//                true, clinic);
//    }
//
//    /**
//     * Registers a new Radiologist.
//     */
//    @Transactional
//    public ApiResponse registerRadiologist(RadiologistRegistrationDto dto) {
//
//        checkIfUserExists(dto.getEmail(), dto.getMobileNo());
//
//        User user = createUser(dto.getEmail(), dto.getMobileNo(), dto.getPassword(), Role.RADIOLOGIST);
//        userRepository.save(user);
//
//        Radiologist radiologist = new Radiologist();
//        radiologist.setUser(user);
//        radiologist.setName(dto.getName());
//        radiologistRepository.save(radiologist);
//
//        log.info("Successfully registered Radiologist: {}", dto.getName());
//        return new ApiResponse("Registration successful for Radiologist: " + dto.getName(),
//                true, radiologist);
//    }
//
//
//    private void checkIfUserExists(String email, String mobileNo) {
//        if (userRepository.existsByEmail(email)) {
//            log.error("Registration failed. Email already exists: {}", email);
//            throw new InvalidCredentialsException("Email already registered");
//        }
//        if (userRepository.existsByMobileNo(mobileNo)) {
//            log.error("Registration failed. Mobile number already exists: {}", mobileNo);
//            throw new InvalidCredentialsException("Mobile number already registered");
//        }
//    }
//
//    private User createUser(String email, String mobileNo, String rawPassword, Role role) {
//        User user = new User();
//        user.setEmail(email);
//        user.setMobileNo(mobileNo);
//        user.setPassword(passwordEncoder.encode(rawPassword));
//        user.setRole(role);
//        return user;
//    }
//}
//
//
//
//
//
//
//
//
//
//
//
//
//
