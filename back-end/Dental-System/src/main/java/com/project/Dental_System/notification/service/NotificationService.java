package com.project.Dental_System.notification.service;

import com.project.Dental_System.dental.model.Patient;
import com.project.Dental_System.notification.dto.NotificationDto;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public interface NotificationService {

    void updateNotification(Patient patient);
    void saveNotification(Patient patient);
    List<NotificationDto> getNotifications(String email, String role);
    void markAsRead( String role, Long pid);
    void clearNotification( String role, Long pid);
    void clearAll(String email, String role);


}
