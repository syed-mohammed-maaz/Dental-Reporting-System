package com.project.Dental_System.dental.service.implementations;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.file.AccessDeniedException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;

import com.project.Dental_System.Auth.exception.UserNotFoundException;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.dental.repository.PatientRepository;
import com.project.Dental_System.dental.service.FileService;

import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class FileServiceImpl implements FileService {

    private final PatientRepository patientRepository;


    public FileServiceImpl(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
 
    }


    @Override
    public Resource downloadPrescription(Long patientId, String requesterRole, String requesterEmail) throws IOException {
        // Fetch patient record
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new EntityNotFoundException("Patient not found"));


        // Check if the user has permission to access the report
        if (!(requesterRole.equals("ADMIN") ||
             (requesterRole.equals("RADIOLOGIST") && patient.getAssignedTo().getEmail().equals(requesterEmail)) ||
             (requesterRole.equals("USER") && patient.getAssignedBy().getEmail().equals(requesterEmail)))) {
            throw new SecurityException("Access denied! You do not have permission to download this Prescripton.");    
        }

        log.info(requesterRole+" {} is downloading prescription for patient {}", requesterEmail, patientId);

          // Get file path
        Path filePath = Paths.get(patient.getPrescriptionPath());

        // Check if file exists
        if (!Files.exists(filePath)) {
            throw new FileNotFoundException("Prescription file not found for patient ID: " + patientId);
        }

        // Load file as a resource
        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            throw new FileNotFoundException("Cannot read file: " + filePath);
        }

        return resource;
    }
        
    @Override
    public Resource downloadReport(Long patientId, String role, String email) throws IOException {
        // Fetch patient record from database
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new EntityNotFoundException("Patient not found"));
    
        // Check if the user has permission to access the report
        if (!(role.equals("ADMIN") ||
             (role.equals("RADIOLOGIST") && patient.getAssignedTo().getEmail().equals(email)) ||
             (role.equals("USER") && patient.getAssignedBy().getEmail().equals(email)))) {
            throw new SecurityException("Access denied! You do not have permission to download this report.");  
        }

        log.info(role +" {} is downloading report for patient {}", email, patientId);
    
        // Get report file path
        Path filePath = Paths.get(patient.getReportPdfPath());
    
        // Ensure the file exists
        if (!Files.exists(filePath)) {
            throw new FileNotFoundException("Report file not found for patient ID: " + patientId);
        }
    
        // Load file as a resource
        Resource resource = new UrlResource(filePath.toUri());
        if (!resource.exists() || !resource.isReadable()) {
            throw new FileNotFoundException("Cannot read file: " + filePath);
        }
    
        return resource;
    }


    @Override
    public Resource downloadImage(Long patientId, String role, String email) throws IOException {
          // Fetch patient record from database
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new EntityNotFoundException("Patient not found"));
    
        // Check if the user has permission to access the report
        if (!(role.equals("ADMIN") ||
             (role.equals("RADIOLOGIST") && patient.getAssignedTo().getEmail().equals(email)) ||
             (role.equals("USER") && patient.getAssignedBy().getEmail().equals(email)))) {
            throw new SecurityException("Access denied! You do not have permission to download this report.");
        }
        log.info(role +" {} is downloading image for patient {}", email, patientId);

         // Get file path
        Path filePath = Paths.get(patient.getImagePath());

        // Check if file exists
        if (!Files.exists(filePath)) {
            throw new FileNotFoundException("Image file not found for patient ID: " + patientId);
        }

        // Load file as a resource
        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            throw new FileNotFoundException("Cannot read file: " + filePath);
        }

        return resource;
    
    }
    
       
}


              