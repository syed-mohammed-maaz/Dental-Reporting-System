package com.project.Dental_System.Auth.repository;


import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
/**
 * UserRepository
 * Provides CRUD operations and custom queries for User entities.
 *
 * Key Responsibilities:
 * - Retrieve users by email or mobile number.
 * - Check for user existence by unique fields.
 * - Leverage JPA's default methods for data manipulation.
 *
 * Dependencies:
 * - Extends JpaRepository to inherit standard database operations.
 */

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Finds a user by email.
     *
     * @param email The email address to search for.
     * @return An Optional containing the User entity if found.
     */
    Optional<User> findByEmail(String email);

    /**
     * Finds a user by mobile number.
     *
     * @param mobileNo The mobile number to search for.
     * @return An Optional containing the User entity if found.
     */
    Optional<User> findByMobileNo(String mobileNo);

    /**
     * Checks if a user exists by email.
     *
     * @param email The email address to check.
     * @return True if a user exists with the given email, false otherwise.
     */
    boolean existsByEmail(String email);

    /**
     * Checks if a user exists by mobile number.
     *
     * @param mobileNo The mobile number to check.
     * @return True if a user exists with the given mobile number, false otherwise.
     */
    boolean existsByMobileNo(String mobileNo);



    List<User> findByRole(Role role);

}



