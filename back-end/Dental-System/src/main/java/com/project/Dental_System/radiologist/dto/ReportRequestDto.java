package com.project.Dental_System.radiologist.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * DTO for handling radiology report submission.
 */
@Data
public class ReportRequestDto {

    @NotNull(message = "Patient ID is required")
    private Long patientId;

    @NotBlank(message = "Case description is required")
    private String caseDescription;

    @NotBlank(message = "Findings section cannot be empty")
    private String findings;

    @NotBlank(message = "Impression must be provided")
    private String impression;

    @NotBlank(message = "Recommendations cannot be empty")
    private String recommendations;

    private String additionalComments; // Optional field

}
