package com.project.Dental_System.Auth.repository;

import com.project.Dental_System.Auth.model.Radiologist;
import com.project.Dental_System.Auth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * RadiologistRepository
 * Provides CRUD operations for managing radiologist entities.
 *
 * Key Responsibilities:
 * - Retrieve radiologist information.
 * - Manage associations between users and radiologists.
 *
 * Dependencies:
 * - Extends JpaRepository to inherit standard database operations.
 */

@Repository
public interface RadiologistRepository extends JpaRepository<Radiologist, Long> {

    /**
     * Finds a radiologist by its associated user.
     *
     * @param user The User entity associated with the radiologist.
     * @return An Optional containing the Radiologist entity if found.
     */
    Optional<Radiologist> findByUser(User user);

    /**
     * Checks if a radiologist exists for a specific user.
     *
     * @param user The User entity to check.
     * @return True if a radiologist exists, false otherwise.
     */
    boolean existsByUser(User user);
}


