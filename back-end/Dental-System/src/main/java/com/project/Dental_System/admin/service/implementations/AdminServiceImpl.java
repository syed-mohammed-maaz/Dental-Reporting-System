package com.project.Dental_System.admin.service.implementations;

import com.project.Dental_System.Auth.exception.InvalidInputException;
import com.project.Dental_System.Auth.exception.UserNotFoundException;
import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.admin.dto.PatientResponseDto;
import com.project.Dental_System.admin.dto.RadiologistDto;
import com.project.Dental_System.admin.service.AdminService;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.dental.repository.PatientRepository;
import com.project.Dental_System.notification.service.NotificationService;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
public class AdminServiceImpl implements AdminService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public AdminServiceImpl(PatientRepository patientRepository, UserRepository userRepository, NotificationService notificationService) {
        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    /**
     * Fetches all  patient cases from the database.
     *
     * @return List of cases mapped to DTO.
     */
    @Override
    public List<PatientResponseDto> getCases() {
        List<Patient> cases = patientRepository.findAll(); // Fetch all cases
        return cases.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    /**
     * Converts a Patient entity to a PatientResponseDto.
     */
    private PatientResponseDto convertToDto(Patient patient) {
        PatientResponseDto dto = new PatientResponseDto();
        dto.setPatientId(patient.getId());
        dto.setCenterName(patient.getCenterName());
        dto.setPatientName(patient.getPatientName());
        dto.setGender(patient.getGender());
        dto.setEmail(patient.getEmail());
        dto.setMobileNo(patient.getMobileNo());
        dto.setPincode(patient.getPincode());
        dto.setAge(patient.getAge());
        dto.setAddress(patient.getAddress());
        dto.setAssignedBy(patient.getAssignedBy().getEmail()); // Clinic Email
        dto.setAssignedTo(patient.getAssignedTo() != null ? patient.getAssignedTo().getId() : null);
        dto.setAssignedToEmail(patient.getAssignedTo() != null ? patient.getAssignedTo().getEmail() : null);//email of radiologist
        dto.setPrescriptionUrl("/api/patients/downloadPrescription/" + patient.getId()); // Generate File Download URL
        dto.setCaseStatus(patient.getCaseStatus());
        dto.setUpdatedAt(patient.getUpdatedAt());
        return dto;
    }



    /**
     * Retrieves all users with the role of radiologist.
     * @return List of radiologists mapped to DTO.
     */
    @Override
    public List<RadiologistDto> getAllRadiologists() {
        List<User> radiologists = userRepository.findByRole(Role.RADIOLOGIST);
        if (radiologists.isEmpty()) {
            throw new UserNotFoundException("No radiologists found in the system.");
        }
        return radiologists.stream()
                .map(user -> new RadiologistDto(user.getId(), user.getEmail(), user.getRadiologist().getName()))
                .collect(Collectors.toList());
    }

    /**
     * Assigns a patient case to a radiologist.
     * @param patientId     ID of the patient case.
     * @param radiologistId ID of the radiologist.
     * @return Success message.
     */
    @Override
    public String assignCaseToRadiologist(Long patientId, Long radiologistId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new InvalidInputException("Patient record not found for ID: " + patientId));

        if (patient.getAssignedTo() != null) {
            throw new IllegalStateException("Case is already assigned to a radiologist.");
        }

        User radiologist = userRepository.findById(radiologistId)
                .orElseThrow(() -> new UserNotFoundException("Radiologist not found for ID: " + radiologistId));

        if (!radiologist.getRole().equals(Role.RADIOLOGIST)) {
            throw new IllegalArgumentException("The selected user is not a radiologist.");
        }

        patient.setAssignedTo(radiologist);
        patient.setCaseStatus("ASSIGNED"); // Update case status
        patient.setUpdatedAt(LocalDateTime.now());// Update time
        Patient savedPatient=patientRepository.save(patient);

        //update notification
        notificationService.updateNotification(savedPatient);

        return "Case assigned successfully to: " + radiologist.getEmail();
    }





}
