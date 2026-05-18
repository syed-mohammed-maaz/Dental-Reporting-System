package com.project.Dental_System.admin.service;

import com.project.Dental_System.admin.dto.CreateAdminDto;
import com.project.Dental_System.admin.dto.UpdateUserDto;
import com.project.Dental_System.admin.dto.UserResponseDto;
import java.util.List;

/**
 * Interface for managing admin-related user operations.
 */
public interface AdminUserService {
    List<UserResponseDto> getAllUsers();
    String deleteUser(Long userId);
    String updateUser(Long userId, UpdateUserDto updateUserDto);
    String createAdmin(CreateAdminDto createAdminDto);
}
