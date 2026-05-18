package com.project.Dental_System.Auth.repository;

import com.project.Dental_System.Auth.model.DentalClinic;
import com.project.Dental_System.Auth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * DentalClinicRepository
 * Provides CRUD operations for managing dental clinic entities.
 *
 * Key Responsibilities:
 * - Retrieve dental clinic information.
 * - Manage associations between users and dental clinics.
 *
 * Dependencies:
 * - Extends JpaRepository to inherit standard database operations.
 */

@Repository
public interface DentalClinicRepository extends JpaRepository<DentalClinic, Long> {

    /**
     * Finds a dental clinic by its associated user.
     *
     * @param user The User entity associated with the dental clinic.
     * @return An Optional containing the DentalClinic entity if found.
     */
    Optional<DentalClinic> findByUser(User user);

    /**
     * Checks if a dental clinic exists for a specific user.
     *
     * @param user The User entity to check.
     * @return True if a dental clinic exists, false otherwise.
     */
    boolean existsByUser(User user);
}

