package com.project.Dental_System.radiologist.service;

import com.project.Dental_System.radiologist.dto.AssignedCaseDto;
import com.project.Dental_System.radiologist.dto.ReportRequestDto;

import java.util.List;

/**
 * Service interface for radiologist-related operations.
 */
public interface RadiologistService {

    /**
     * Retrieves assigned cases for a specific radiologist.
     */
    List<AssignedCaseDto> getAssignedCases(Long radiologistId);

    /**
     * Fetches the radiologist's ID using their email.
     */
    Long getRadiologistIdByEmail(String email);

    public String generateReport(Long radiologistId, ReportRequestDto reportDto);
}
