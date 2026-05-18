package com.project.Dental_System.Auth.service;

import jakarta.mail.internet.MimeMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

/**
 * EmailService
 * Handles email sending functionalities, including sending password reset emails.
 * Utilizes JavaMailSender for SMTP-based email delivery.
 *
 * Key Responsibilities:
 * - Send password reset links to users.
 * - Provide reusable methods for sending emails with various configurations.
 *
 * Dependencies:
 * - JavaMailSender: Configured with SMTP settings.
 */

@Service
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    /**
     * Constructor-based dependency injection.
     *
     * @param mailSender Configured JavaMailSender instance.
     */
    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    /**
     * Sends a password reset email to the user.
     *
     * @param toEmail The recipient's email address.
     * @param resetToken The password reset token to include in the email.
     * @throws MailException if there is an issue sending the email.
     */
    public void sendPasswordResetEmail(String toEmail, String resetToken) {
        String subject = "Password Reset Request";
        String resetLink = "http://localhost:3000/reset-password?token=" + resetToken;
        String body = "<p>Dear User,</p>"
                + "<p>You requested to reset your password. Click the link below to reset it:</p>"
                + "<a href='" + resetLink + "'>Reset Password</a>"
                + "<p>If you did not request this, please ignore this email.</p>";

        sendEmail(toEmail, subject, body);
    }

    /**
     * Sends a generic email with the specified subject and body.
     *
     * @param toEmail The recipient's email address.
     * @param subject The subject of the email.
     * @param body The body of the email (supports HTML content).
     * @throws MailException if there is an issue sending the email.
     */
    public void sendEmail(String toEmail, String subject, String body) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(body, true); // Enable HTML

            mailSender.send(message);
            log.info("Email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send email to: {}. Error: {}", toEmail, e.getMessage());
            throw new MailException("Unable to send email") {
            };
        }
    }
}

