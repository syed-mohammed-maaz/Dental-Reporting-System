package com.project.Dental_System.dental.controller;
import org.springframework.core.io.Resource;
import com.project.Dental_System.Auth.util.JwtUtil;
import com.project.Dental_System.dental.dto.PatientDto;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.dental.service.FileService;
import com.project.Dental_System.dental.service.PatientService;
import com.project.Dental_System.dental.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.io.IOException;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@Slf4j
public class PatientController {


    private final FileService fileService;
    private final JwtUtil jwtUtil;
    private final PatientService patientService;


    public PatientController(PatientService patientService,FileService fileService, JwtUtil jwtUtil) {
        this.patientService = patientService;
        this.fileService = fileService;
        this.jwtUtil = jwtUtil;
    }
 
 

    /**
     * Handles the patient data submission along with the prescription file upload.
     * 
     * @param patientDto The validated patient data received from the frontend.
     * @param accessToken The accessToken received from cookies
     * @return ResponseEntity with success or error message.
     */
    @PostMapping("/upload")
    public ResponseEntity<ApiResponse> uploadPatientData(@Valid @ModelAttribute PatientDto patientDto,
                                                         @CookieValue("accessToken") String accessToken) {
        String email= jwtUtil.extractEmail(accessToken);
        try {
            Patient savedPatient = patientService.savePatientRecord(patientDto,email);
            return ResponseEntity.ok(new ApiResponse("Patient data uploaded successfully", true,null));
        } catch (IllegalArgumentException e) {
            log.error("File upload error: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(e.getMessage(), false, null));
        } catch (IOException e) {
            log.error("File saving error: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse("Error saving prescription file", false, null));
        }
    }


    /**
     * Endpoint for downloading a prescription file.
     * Only accessible by Admin (All Cases) and Radiologists (Assigned Cases).
     */
    @GetMapping("/downloadPrescription/{patientId}")
    public ResponseEntity<Resource> downloadPrescription(@PathVariable Long patientId, 
                                                         @CookieValue("accessToken") String accessToken) throws IOException {
        String email = jwtUtil.extractEmail(accessToken);
        String role = jwtUtil.extractRole(accessToken);

        Resource fileResource=fileService.downloadPrescription(patientId, role, email);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_PLAIN) // Ensuring .txt file format
                .header(HttpHeaders.CONTENT_DISPOSITION, 
                        "attachment; filename=\"" + fileResource.getFilename() + "\"")
                .body(fileResource);
          
    }


    private MediaType getMediaType(String filename) {
        if (filename.toLowerCase().endsWith(".png")) {
            return MediaType.IMAGE_PNG;
        } else if (filename.toLowerCase().endsWith(".jpg") || filename.toLowerCase().endsWith(".jpeg")) {
            return MediaType.IMAGE_JPEG;
        } else {
            return MediaType.APPLICATION_OCTET_STREAM; // Default type
        }
    }

        /**
     * Endpoint for downloading a Image file.
     * Only accessible by Admin (All Cases) and Radiologists (Assigned Cases).
     */
    @GetMapping("/downloadImage/{patientId}")
    public ResponseEntity<Resource> downloadImage(@PathVariable Long patientId, 
                                                         @CookieValue("accessToken") String accessToken) throws IOException {
        String email = jwtUtil.extractEmail(accessToken);
        String role = jwtUtil.extractRole(accessToken);

        Resource imageResource=fileService.downloadImage(patientId, role, email);
        MediaType mediaType = getMediaType(imageResource.getFilename());
        return ResponseEntity.ok()
                .contentType(mediaType)
                 // Ensuring .png file format
                .header(HttpHeaders.CONTENT_DISPOSITION, 
                        "attachment; filename=\"" + imageResource.getFilename() + "\"")
                .body(imageResource);
          
    }
    
    @GetMapping("/downloadReport/{patientId}")
    public ResponseEntity<Resource> downloadReport(
        @PathVariable Long patientId,
        @CookieValue("accessToken") String accessToken) throws IOException {

    String email = jwtUtil.extractEmail(accessToken);
    String role = jwtUtil.extractRole(accessToken);

    Resource reportResource = fileService.downloadReport(patientId, role, email);

    return ResponseEntity.ok()
            .contentType(MediaType.APPLICATION_PDF) // Ensure it's a PDF file
            .header(HttpHeaders.CONTENT_DISPOSITION, 
                    "attachment; filename=\"" + reportResource.getFilename() + "\"")
            .body(reportResource);
}


}