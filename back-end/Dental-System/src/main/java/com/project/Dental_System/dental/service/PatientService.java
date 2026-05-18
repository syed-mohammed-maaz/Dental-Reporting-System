package com.project.Dental_System.dental.service;


import com.project.Dental_System.dental.dto.PatientDto;
import com.project.Dental_System.dental.model.Patient;

import java.io.IOException;

public interface PatientService {

    /**
     * Saves a new patient record along with the uploaded prescription file.
     */
    public Patient savePatientRecord(PatientDto patientDto,String email) throws IOException;


}

