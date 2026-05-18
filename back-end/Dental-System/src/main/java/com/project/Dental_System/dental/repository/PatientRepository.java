package com.project.Dental_System.dental.repository;

import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.dental.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
   

        // Fetch all patients (Admin will filter cases in frontend)
        List<Patient> findAll();

        // Fetch only unassigned cases (patients where assignedTo is NULL)
        @Query("SELECT p FROM Patient p WHERE p.assignedTo IS NULL")
        List<Patient> findUnassignedCases();

        /**
         * Finds all patient cases assigned to a specific radiologist.
         * @param radiologist the assigned radiologist
         * @return List of assigned patients
         */
        List<Patient> findByAssignedTo(User radiologist);

    /**
     * Finds all patient cases assigned by a specific dental clinic.
     * @param clinic who assigned the case
     * @return List of assigned patients
     */
    List<Patient> findByAssignedBy(User clinic);
}
