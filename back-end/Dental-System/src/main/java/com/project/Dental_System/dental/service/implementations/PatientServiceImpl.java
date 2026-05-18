package com.project.Dental_System.dental.service.implementations;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

import com.project.Dental_System.notification.service.NotificationService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.Auth.util.UserValidationUtil;
import com.project.Dental_System.dental.dto.PatientDto;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.dental.repository.PatientRepository;
import com.project.Dental_System.dental.service.PatientService;

@Service
public class PatientServiceImpl implements PatientService {

    private final UserValidationUtil userValidationUtil;
    private final NotificationService notificationService;
    private final PatientRepository patientRepository;
    private static final String UPLOAD_DIR = "uploads/prescriptions/";
    private static final String UPLOAD_DIR_IMG= "uploads/images/";

   
     public PatientServiceImpl(PatientRepository patientRepository, UserValidationUtil userValidationUtil, NotificationService notificationService) {
        this.patientRepository = patientRepository;
        this.userValidationUtil=userValidationUtil;
         this.notificationService = notificationService;
     }
    /**
     * Saves a new patient record along with the uploaded prescription file.
     */
    @Transactional
    @Override
    public Patient savePatientRecord(PatientDto patientDto,String email) throws IOException {
        MultipartFile file = patientDto.getPrescriptionFile();
        MultipartFile image=patientDto.getImageFile();

        // Validate file type
        if (!(file.getOriginalFilename().endsWith(".txt")) ) {
            throw new IllegalArgumentException("Only .txt files are allowed");
        }

        // Validate file type
        String imageFileName = image.getOriginalFilename().toLowerCase();
        if (!(imageFileName.endsWith(".png") || imageFileName.endsWith(".jpg") || imageFileName.endsWith(".jpeg"))) {
            throw new IllegalArgumentException("Only .png, .jpg, or .jpeg images are allowed");
        }


        // Ensure the upload directory exists
        Files.createDirectories(Paths.get(UPLOAD_DIR));

        // Ensure the upload directory exists
        Files.createDirectories(Paths.get(UPLOAD_DIR_IMG));

        // Generate unique filename
        String uniqueFilename = generateUniqueFilename(file.getOriginalFilename());

        // Generate unique image filename
        String uniqueImagename = generateUniqueFilename(image.getOriginalFilename());

        // Save file to server
        Path filePath = Paths.get(UPLOAD_DIR + uniqueFilename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // Save image to server
        Path imagePath = Paths.get(UPLOAD_DIR_IMG + uniqueImagename);
        Files.copy(image.getInputStream(), imagePath, StandardCopyOption.REPLACE_EXISTING);

        //find user id for patient through email
        User user=userValidationUtil.validateUserByEmail(email);

        // Save patient record to database
        Patient patient = new Patient();
        patient.setCenterName(patientDto.getCenterName());
        patient.setPatientName(patientDto.getPatientName());
        patient.setGender(patientDto.getGender());
        patient.setEmail(patientDto.getEmail());
        patient.setMobileNo(patientDto.getMobileNo());
        patient.setPincode(patientDto.getPincode());
        patient.setAge(patientDto.getAge());
        patient.setAddress(patientDto.getAddress());
        patient.setPrescriptionPath(filePath.toString());  // Store file path
        patient.setImagePath(imagePath.toString()); //store image path
        patient.setAssignedBy(user);

        Patient savedPatient=patientRepository.save(patient);
        //save in notification
        notificationService.saveNotification(savedPatient);
        return savedPatient;
    }

    /**
     * Generates a unique filename for uploaded files using UUID and timestamp.
     */

    private String generateUniqueFilename(String originalFilename) {
        String extension = "";
        int index = originalFilename.lastIndexOf(".");
        if (index > 0) {
            extension = originalFilename.substring(index);
        }
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
        return UUID.randomUUID().toString() + "_" + timestamp + extension;
    }
}
