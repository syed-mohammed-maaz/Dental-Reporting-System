package com.project.Dental_System.Auth.repository;

import com.project.Dental_System.Auth.model.OtpToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OtpTokenRepository extends JpaRepository<OtpToken, Long> {
    Optional<OtpToken> findByMobileNo(String mobileNo);

    @Modifying
    @Query("DELETE FROM OtpToken o WHERE o.mobileNo = :mobileNo")
    void deleteByMobileNo(@Param("mobileNo") String mobileNo);

    List<OtpToken> findAllByExpirationBefore(LocalDateTime expiration);
}
