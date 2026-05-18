package com.project.Dental_System.radiologist.service.implementations;


import com.project.Dental_System.Auth.exception.InvalidInputException;
import com.project.Dental_System.Auth.exception.UserNotFoundException;
import com.project.Dental_System.Auth.model.Role;
import com.project.Dental_System.Auth.model.User;
import com.project.Dental_System.Auth.repository.UserRepository;
import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.dental.repository.PatientRepository;
import com.project.Dental_System.notification.service.NotificationService;
import com.project.Dental_System.radiologist.dto.AssignedCaseDto;
import com.project.Dental_System.radiologist.dto.ReportRequestDto;
import com.project.Dental_System.radiologist.service.RadiologistService;

import lombok.extern.slf4j.Slf4j;

import com.itextpdf.io.font.constants.StandardFonts;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.font.PdfFont;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.kernel.numbering.RomanNumbering;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.properties.TextAlignment;

import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;


import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
public class RadiologistServiceImpl implements RadiologistService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private static final String REPORTS_DIR = "uploads/reports/";

    public RadiologistServiceImpl(PatientRepository patientRepository, UserRepository userRepository, NotificationService notificationService) {
        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    @Override
    public List<AssignedCaseDto> getAssignedCases(Long radiologistId) {
        // Fetch the radiologist from the database
        User radiologist = userRepository.findById(radiologistId)
                .orElseThrow(() -> new UserNotFoundException("Radiologist not found for ID: " + radiologistId));

        // Ensure the user is actually a radiologist
        if (!radiologist.getRole().equals(Role.RADIOLOGIST)) {
            throw new IllegalArgumentException("User is not a radiologist.");
        }

        // Fetch assigned cases from the database
        List<Patient> assignedCases = patientRepository.findByAssignedTo(radiologist);

        // Convert entity to DTO
        return assignedCases.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    /**
     * Converts a Patient entity into an AssignedCaseDto.
     */
    private AssignedCaseDto convertToDto(Patient patient) {
        AssignedCaseDto dto = new AssignedCaseDto();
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
        dto.setAssignedTo(patient.getAssignedTo().getEmail()); //get radiologist email
        dto.setPrescriptionUrl("/api/patients/downloadPrescription/" + patient.getId());
        dto.setUpdatedAt(patient.getUpdatedAt());
     
        return dto;
    }

    @Override
    public Long getRadiologistIdByEmail(String email) {
        User radiologist = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("Radiologist not found with email: " + email));

        if (!radiologist.getRole().equals(Role.RADIOLOGIST)) {
            throw new IllegalArgumentException("User is not a radiologist.");
        }

        return radiologist.getId();
    }




    @Override
    public String generateReport(Long radiologistId, ReportRequestDto reportDto) {
        // Fetch the patient from the database
        Patient patient = patientRepository.findById(reportDto.getPatientId())
                .orElseThrow(() -> new InvalidInputException("Patient record not found for ID: " + reportDto.getPatientId()));

        // Ensure the patient is assigned to this radiologist
        if (patient.getAssignedTo() == null || !patient.getAssignedTo().getId().equals(radiologistId)) {
            throw new InvalidInputException("Unauthorized: This case is not assigned to you.");
        }

        // Generate a unique file name
        String fileName = generateUniqueFileName(patient.getId());
        String reportPath = REPORTS_DIR + fileName;

        // Generate the PDF file
        try {
            createPdfReport(reportDto, patient, reportPath);
        } catch (Exception e) {
            log.error("Error generating PDF report: {}", e.getMessage());
            throw new RuntimeException("Failed to generate report.");
        }

        // Update patient record with report path and change case status
        patient.setReportPdfPath(reportPath);
        patient.setCaseStatus("COMPLETED");
        patient.setUpdatedAt(LocalDateTime.now());
        Patient savedPatient= patientRepository.save(patient);

        //update notification
        notificationService.updateNotification(savedPatient);
        return reportPath;
    }

    /**
     * Generates a unique file name using the patient ID and timestamp.
     */
    private String generateUniqueFileName(Long patientId) {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
        return "Report_" + patientId + "_" + timestamp + ".pdf";
    }

    /**
     * Creates a PDF report from the given data.
     */
    private void createPdfReport(ReportRequestDto reportDto, Patient patient, String reportPath) throws IOException {
    File reportsDirectory = new File(REPORTS_DIR);
    if (!reportsDirectory.exists()) reportsDirectory.mkdirs();

    PdfWriter writer = new PdfWriter(reportPath);
    PdfDocument pdf = new PdfDocument(writer);
    Document document = new Document(pdf);

    // Set default font to Times New Roman
    PdfFont timesNewRoman = PdfFontFactory.createFont(StandardFonts.TIMES_ROMAN);
    document.setFont(timesNewRoman);

    // Title (Centered, Bold, Larger Font)
    Paragraph title = new Paragraph("Radiology Report")
        .setFontSize(20)
        .setBold()
        .setFontColor(ColorConstants.BLACK)
        .setTextAlignment(TextAlignment.CENTER);
    document.add(title);

    document.add(new Paragraph("Generated on: " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm"))));
    document.add(new Paragraph("\n"));

    // Patient Details
    document.add(new Paragraph("Patient Details").setBold().setFontSize(14));
    document.add(new Paragraph("Name: " + patient.getPatientName()));
    document.add(new Paragraph("Age: " + patient.getAge() + " | Gender: " + patient.getGender()));
    document.add(new Paragraph("Email: " + patient.getEmail()));
    document.add(new Paragraph("Contact: " + patient.getMobileNo()));
    document.add(new Paragraph("\n"));

    // Case Description
    document.add(new Paragraph("Case Description").setBold().setFontSize(14));
    document.add(new Paragraph(reportDto.getCaseDescription()));
    document.add(new Paragraph("\n"));

    // Findings
    document.add(new Paragraph("Findings").setBold().setFontSize(14));
    document.add(new Paragraph(reportDto.getFindings()));
    document.add(new Paragraph("\n"));

    // Impression/Diagnosis
    document.add(new Paragraph("Impression / Diagnosis").setBold().setFontSize(14));
    document.add(new Paragraph(reportDto.getImpression()));
    document.add(new Paragraph("\n"));

    // Recommendations
    document.add(new Paragraph("Recommendations").setBold().setFontSize(14));
    document.add(new Paragraph(reportDto.getRecommendations()));
    document.add(new Paragraph("\n"));

    if (reportDto.getAdditionalComments() != null && !reportDto.getAdditionalComments().isEmpty()) {
        document.add(new Paragraph("Additional Comments").setBold().setFontSize(14));
        document.add(new Paragraph(reportDto.getAdditionalComments()));
        document.add(new Paragraph("\n"));
    }

    // Radiologist Details
    document.add(new Paragraph("Radiologist Details").setBold().setFontSize(14));
    document.add(new Paragraph("Radiologist ID: " + patient.getAssignedTo().getId()));
    document.add(new Paragraph("Report Date: " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MMM yyyy"))));

    document.close();
}
}
// private void createPdfReport(ReportRequestDto reportDto, Patient patient, String reportPath) throws IOException {
//     File reportsDirectory = new File(REPORTS_DIR);
//     if (!reportsDirectory.exists()) reportsDirectory.mkdirs();

//     PdfWriter writer = new PdfWriter(reportPath);
//     PdfDocument pdf = new PdfDocument(writer);
//     Document document = new Document(pdf);

//     // Set default font to Times New Roman
//     PdfFont timesNewRoman = PdfFontFactory.createFont(StandardFonts.TIMES_ROMAN);
//     document.setFont(timesNewRoman);

//     // Title (Centered, Bold, Larger Font)
//     Paragraph title = new Paragraph("Radiology Report")
//         .setFontSize(20)
//         .setBold()
//         .setFontColor(ColorConstants.BLACK)
//         .setTextAlignment(TextAlignment.CENTER);
//     document.add(title);

//     document.add(new Paragraph("Generated on: " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm")))
//         .setTextAlignment(TextAlignment.CENTER));
//     document.add(new Paragraph("\n"));

//     // Patient Details (Bold & Professional Formatting)
//     document.add(new Paragraph("Patient Details")
//         .setBold()
//         .setFontSize(14)
//         // .setUnderline()
//         .setMarginBottom(5));
    
//     document.add(new Paragraph("Name: " + patient.getPatientName()).setMarginLeft(15));
//     document.add(new Paragraph("Age: " + patient.getAge() + " | Gender: " + patient.getGender()).setMarginLeft(15));
//     document.add(new Paragraph("Email: " + patient.getEmail()).setMarginLeft(15));
//     document.add(new Paragraph("Contact: " + patient.getMobileNo()).setMarginLeft(15));
//     document.add(new Paragraph("\n"));

//     // Case Description
//     document.add(new Paragraph("Case Description")
//         .setBold()
//         .setFontSize(14)
//         // .setUnderline()
//         .setMarginBottom(5));
//     document.add(new Paragraph(reportDto.getCaseDescription()).setMarginLeft(15));
//     document.add(new Paragraph("\n"));

//     // Findings
//     document.add(new Paragraph("Findings")
//         .setBold()
//         .setFontSize(14)
//         // .setUnderline()
//         .setMarginBottom(5));
//     document.add(new Paragraph(reportDto.getFindings()).setMarginLeft(15));
//     document.add(new Paragraph("\n"));

//     // Impression/Diagnosis
//     document.add(new Paragraph("Impression / Diagnosis")
//         .setBold()
//         .setFontSize(14)
//         // .setUnderline()
//         .setMarginBottom(5));
//     document.add(new Paragraph(reportDto.getImpression()).setMarginLeft(15));
//     document.add(new Paragraph("\n"));

//     // Recommendations
//     document.add(new Paragraph("Recommendations")
//         .setBold()
//         .setFontSize(14)
//         // .setUnderline()
//         .setMarginBottom(5));
//     document.add(new Paragraph(reportDto.getRecommendations()).setMarginLeft(15));
//     document.add(new Paragraph("\n"));

//     // Additional Comments (Only if present)
//     if (reportDto.getAdditionalComments() != null && !reportDto.getAdditionalComments().isEmpty()) {
//         document.add(new Paragraph("Additional Comments")
//             .setBold()
//             .setFontSize(14)
//             // .setUnderline()
//             .setMarginBottom(5));
//         document.add(new Paragraph(reportDto.getAdditionalComments()).setMarginLeft(15));
//         document.add(new Paragraph("\n"));
//     }

//     // Radiologist Details
//     document.add(new Paragraph("Radiologist Details")
//         .setBold()
//         .setFontSize(14)
//         // .setUnderline()
//         .setMarginBottom(5));
//     document.add(new Paragraph("Radiologist ID: " + patient.getAssignedTo().getId()).setMarginLeft(15));
//     document.add(new Paragraph("Report Date: " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MMM yyyy"))).setMarginLeft(15));

//     document.close();
// }
   