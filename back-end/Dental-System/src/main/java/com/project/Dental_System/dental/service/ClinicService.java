package com.project.Dental_System.dental.service;

import com.project.Dental_System.dental.dto.SubmittedCaseDto;

import java.util.List;

public interface ClinicService {
    /**
     * Retrieves assigned cases for a specific radiologist.
     */
    List<SubmittedCaseDto> getSubmittedCases(Long clinicId);

    /**
     * Fetches the clinics ID using their email.
     */
    Long getClinicByEmail(String email);
}
