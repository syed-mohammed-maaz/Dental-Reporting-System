package com.project.Dental_System.admin.service;
import com.project.Dental_System.admin.dto.PatientResponseDto;
import com.project.Dental_System.admin.dto.RadiologistDto;
import java.io.IOException;
import java.util.List;
import org.springframework.core.io.Resource;



public interface AdminService  {

  /**
     * Fetches all unassigned patient cases from the database.
     * @return List of all cases mapped to DTO.
     */
    List<PatientResponseDto> getCases();



  // /**
  //    * Fetches and returns the prescription file for a given patient.
  //    * @param patientId The ID of the patient whose file is requested.
  //    * @return Resource representing the file.
  //    * @throws IOException If there is an issue accessing the file.
  //    */
  //   Resource downloadPrescriptionFile(Long patientId) throws IOException;
  
  
  
  /**
     * Retrieves all users with the role of radiologist
     * @return List of radiologists mapped to DTO.
     */
    List<RadiologistDto> getAllRadiologists();


  /**
     * Assigns a patient case to a radiologist.
     * @param patientId     ID of the patient case.
     * @param radiologistId ID of the radiologist.
     * @return Success message.
     */
    String assignCaseToRadiologist(Long patientId, Long radiologistId);


}
