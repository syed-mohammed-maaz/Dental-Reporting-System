package com.project.Dental_System.admin.service.implementations;

import com.project.Dental_System.Auth.exception.UserNotFoundException;
import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.admin.dto.CreateAdminDto;
import com.project.Dental_System.admin.dto.UpdateUserDto;
import com.project.Dental_System.admin.dto.UserResponseDto;
import com.project.Dental_System.admin.service.AdminUserService;
import com.project.Dental_System.Auth.model.DentalClinic;
import com.project.Dental_System.Auth.repository.DentalClinicRepository;
import com.project.Dental_System.Auth.model.Radiologist;
import com.project.Dental_System.Auth.repository.RadiologistRepository;

import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Implementation of AdminUserService to handle user management.
 */
@Slf4j
@Service
public class AdminUserServiceImpl implements AdminUserService {

    private final UserRepository userRepository;
    private final DentalClinicRepository dentalClinicRepository;
    private final RadiologistRepository radiologistRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserServiceImpl(UserRepository userRepository,
                                DentalClinicRepository dentalClinicRepository,
                                RadiologistRepository radiologistRepository,
                                PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.dentalClinicRepository = dentalClinicRepository;
        this.radiologistRepository = radiologistRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * Fetches all users along with their role-based details.
     */
    @Override
    public List<UserResponseDto> getAllUsers() {
        List<User> users = userRepository.findAll();

        return users.stream().map(user -> {
            UserResponseDto dto = new UserResponseDto();
            dto.setId(user.getId());
            dto.setEmail(user.getEmail());
            dto.setMobileNo(user.getMobileNo());
            dto.setRole(user.getRole().toString());

            if (user.getRole() == Role.USER) {
                Optional<DentalClinic> clinic = dentalClinicRepository.findByUser(user);
                clinic.ifPresent(dentalClinic -> dto.setName(dentalClinic.getClinicName()));
            } else if (user.getRole() == Role.RADIOLOGIST) {
                Optional<Radiologist> radiologist = radiologistRepository.findByUser(user);
                radiologist.ifPresent(rad -> dto.setName(rad.getName()));
            }

            return dto;
        }).collect(Collectors.toList());
    }

    /**
     * Deletes a user.
     * Admins cannot delete other admins.
     */
    @Override
    @Transactional
    public String deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        if (user.getRole() == Role.ADMIN) {
            throw new IllegalArgumentException("Admins cannot be deleted.");
        }

        userRepository.delete(user);
        return "User deleted successfully.";
    }

    /**
     * Updates a user's details.
     * Ensures email and mobile are unique.
     * Prevents admins from updating other admins.
     */
    @Override
    @Transactional
    public String updateUser(Long userId, UpdateUserDto updateUserDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        if (user.getRole() == Role.ADMIN) {
            throw new IllegalArgumentException("Admin details cannot be updated.");
        }

        // Ensure email and mobile are unique
        if (!user.getEmail().equals(updateUserDto.getEmail()) && userRepository.existsByEmail(updateUserDto.getEmail())) {
            throw new IllegalArgumentException("Email already exists.");
        }

        if (!user.getMobileNo().equals(updateUserDto.getMobileNo()) && userRepository.existsByMobileNo(updateUserDto.getMobileNo())) {
            throw new IllegalArgumentException("Mobile number already exists.");
        }

        user.setEmail(updateUserDto.getEmail());
        user.setMobileNo(updateUserDto.getMobileNo());

        // Update role-based details
        if (user.getRole() == Role.USER) {
            Optional<DentalClinic> clinic = dentalClinicRepository.findByUser(user);
            clinic.ifPresent(dentalClinic -> dentalClinic.setClinicName(updateUserDto.getName()));
        } else if (user.getRole() == Role.RADIOLOGIST) {
            Optional<Radiologist> radiologist = radiologistRepository.findByUser(user);
            radiologist.ifPresent(rad -> rad.setName(updateUserDto.getName()));
        }

        userRepository.save(user);
        return "User updated successfully.";
    }

    /**
     * Creates a new admin user.
     * Only an existing admin can create another admin.
     */
    @Override
    @Transactional
    public String createAdmin(CreateAdminDto createAdminDto) {
        if (userRepository.existsByEmail(createAdminDto.getEmail())) {
            throw new IllegalArgumentException("Email already registered.");
        }

        if (userRepository.existsByMobileNo(createAdminDto.getMobileNo())) {
            throw new IllegalArgumentException("Mobile number already registered.");
        }

        User admin = new User();
        admin.setEmail(createAdminDto.getEmail());
        admin.setMobileNo(createAdminDto.getMobileNo());
        admin.setPassword(passwordEncoder.encode(createAdminDto.getPassword())); 
        admin.setRole(Role.ADMIN);

        userRepository.save(admin);
        return "Admin created successfully.";
    }
}
