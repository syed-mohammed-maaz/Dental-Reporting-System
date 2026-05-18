package com.project.Dental_System.dental.service.implementations;

import com.project.Dental_System.Auth.exception.UserNotFoundException;
import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.dental.dto.SubmittedCaseDto;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.dental.repository.PatientRepository;
import com.project.Dental_System.dental.service.ClinicService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClinicServiceImpl implements ClinicService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;

    public ClinicServiceImpl(PatientRepository patientRepository, UserRepository userRepository) {
        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
    }

    /**
     * Converts a Patient entity into an SubmittedCaseDto.
     */
    private SubmittedCaseDto convertToDto(Patient patient) {
        SubmittedCaseDto dto = new SubmittedCaseDto();
        dto.setPatientId(patient.getId());
        dto.setCenterName(patient.getCenterName());
        dto.setPatientName(patient.getPatientName());
        dto.setGender(patient.getGender());
        dto.setEmail(patient.getEmail());
        dto.setMobileNo(patient.getMobileNo());
        dto.setPincode(patient.getPincode());
        dto.setAge(patient.getAge());
        dto.setAddress(patient.getAddress());
        dto.setCaseStatus(patient.getCaseStatus());
        dto.setAssignedBy(patient.getAssignedBy().getEmail()); // Clinic Email
        dto.setAssignedTo(patient.getAssignedTo() !=null ? patient.getAssignedTo().getEmail() : null); //get radiologist email
        dto.setPrescriptionUrl("/api/patients/downloadPrescription/" + patient.getId());
        dto.setUpdatedAt(patient.getUpdatedAt());

        return dto;
    }

    @Override
    public List<SubmittedCaseDto> getSubmittedCases(Long clinicId) {

        // Fetch the Dental CLinics from the database
        User clinic = userRepository.findById(clinicId)
                .orElseThrow(() -> new UserNotFoundException("Dental Clinic not found for ID: " + clinicId));

        // Ensure the user is actually a dental clinic
        if (!clinic.getRole().equals(Role.USER)) {
            throw new IllegalArgumentException("User is not a Dental Clinic.");
        }

        // Fetch clinic submitted cases from the database
        List<Patient> submittedCases = patientRepository.findByAssignedBy(clinic);

        // Convert entity to DTO
        return submittedCases.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public Long getClinicByEmail(String email) {
        User clinic = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("Dental Clinic not found with email: " + email));

        if (!clinic.getRole().equals(Role.USER)) {
            throw new IllegalArgumentException("User is not a Dental Clinic.");
        }

        return clinic.getId();
    }
}
