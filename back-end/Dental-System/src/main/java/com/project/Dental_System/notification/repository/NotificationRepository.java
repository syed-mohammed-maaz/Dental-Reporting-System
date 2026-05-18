package com.project.Dental_System.notification.repository;

import com.project.Dental_System.notification.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    // Admin role: fetch all notifications where adminStatus is NOT 'CLEARED'
    List<Notification> findByAdminStatusNot(String status);

    // Radiologist role: fetch where patient.assignedTo.id matches user and status is NOT 'CLEARED'
    List<Notification> findByPatient_AssignedTo_IdAndRadiologistStatusNot(Long userId, String status);

    // Clinic role: fetch where patient.assignedBy.id matches user and status is NOT 'CLEARED'
    List<Notification> findByPatient_AssignedBy_IdAndClinicStatusNot(Long userId, String status);

    Optional<Notification> findByPatient_Id(Long patientId);
}