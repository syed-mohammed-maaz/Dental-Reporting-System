package com.project.Dental_System.Auth.repository;

import com.project.Dental_System.Auth.model.PasswordReset;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.Optional;

public interface PasswordResetRepository extends JpaRepository<PasswordReset, Long> {
    Optional<PasswordReset> findByToken(String token);

    @Modifying
    @Query("DELETE FROM PasswordReset t WHERE t.expiration < :now")
    int deleteByExpirationBefore(@Param("now") LocalDateTime now);

    @Modifying
    @Query("DELETE FROM PasswordReset t WHERE t.user.id = :userId")
    void deleteByUserId(@Param("userId") Long userId);
}
