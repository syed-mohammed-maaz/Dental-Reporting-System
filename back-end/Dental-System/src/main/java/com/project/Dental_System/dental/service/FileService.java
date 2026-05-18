package com.project.Dental_System.dental.service;

import java.io.IOException;

import org.springframework.core.io.Resource;


public interface FileService {


Resource downloadPrescription(Long patientId, String requesterRole, String requesterEmail) throws IOException;
    
public Resource downloadReport(Long patientId, String role, String email) throws IOException;

Resource downloadImage(Long patientId, String role, String email) throws IOException;
}
