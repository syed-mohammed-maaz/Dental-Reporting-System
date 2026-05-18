package com.project.Dental_System.Auth.util;


import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;
/**
 * EmailUtil
 * Utility for sending emails using JavaMailSender.
 *
 * Key Responsibilities:
 * - Configure and send transactional emails (e.g., password reset).
 * - Support HTML and plain text emails.
 */

@Component
public class EmailUtil {

    private final JavaMailSender mailSender;

    public EmailUtil(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    /**
     * Sends an email to the specified recipient.
     *
     * @param to The recipient's email address.
     * @param subject The subject of the email.
     * @param body The content of the email (plain text or HTML).
     */

    public void sendEmail(String to, String subject, String body) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(body, true); // true for HTML content

        mailSender.send(message);
    }
}
