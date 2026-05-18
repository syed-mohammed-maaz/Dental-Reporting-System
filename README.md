# Dental Diagnosis and Radiologist Reporting System

## Overview
This repository contains a full-stack web application that connects dental clinics with radiologists to manage patient cases and generate radiology reports. It includes:
- A Spring Boot backend for authentication, case workflow, notifications, and PDF report generation.
- A React frontend with role-based dashboards for Admins, Dental Clinics, and Radiologists.

## Roles and Workflow
- Dental Clinic (USER): Registers, logs in, uploads patient case data with prescription and image files, and tracks case status.
- Admin: Reviews submitted cases, assigns them to radiologists, and manages users.
- Radiologist: Views assigned cases, downloads files, and generates PDF reports.

Typical case lifecycle:
1. Dental Clinic uploads a case (status: SUBMITTED).
2. Admin assigns a radiologist (status: ASSIGNED).
3. Radiologist generates a PDF report (status: COMPLETED).
4. Notifications are updated for each role.

## Tech Stack
Backend:
- Java 21
- Spring Boot 3.4.1 (Web, Security, Data JPA, Validation, Mail)
- MySQL
- JWT (jjwt)
- iText PDF

Frontend:
- React 18 (Create React App)
- React Router
- Axios
- Bootstrap / React-Bootstrap

## Project Structure
- back-end/Dental-System: Spring Boot application
- front-end/dental-application: React application
- uploads: Local file storage for prescriptions, images, and reports

## Implementation Details
### Authentication and Authorization
- JWT access tokens are stored in HttpOnly cookies.
- Refresh tokens are stored in the database and used to renew access tokens.
- Role-based access control is enforced in Spring Security for Admin, Radiologist, and Dental Clinic endpoints.

### Core Modules
Backend packages:
- Auth: Registration, login (email and mobile OTP), refresh tokens, password reset, JWT utilities
- Dental: Patient case upload and file download
- Admin: Case assignment and user management
- Radiologist: Assigned cases and PDF report generation
- Notification: Role-based notification feed and status tracking

Frontend areas:
- Auth pages: login, role selection, registration, forgot/reset password
- Dashboards: Admin, Radiologist, Dental Clinic
- Sections: case assignment, case tracking, report generation, notifications, user management

### Data Model (Key Entities)
- User (role, email, mobile, password)
- DentalClinic (clinic name linked to User)
- Radiologist (name, profile type linked to User)
- Patient (case data, file paths, assignedBy/assignedTo, status)
- Notification (status per role per patient)
- RefreshToken, PasswordReset, OtpToken

### File Storage
- Prescriptions: uploads/prescriptions (txt only)
- Images: uploads/images (jpg, jpeg, png)
- Reports: uploads/reports (PDF)

## API Overview (Main Endpoints)
Auth:
- POST /api/register/dentalClinic
- POST /api/register/radiologist
- POST /api/login/email
- POST /api/login/mobile
- POST /api/login/requestOtp
- POST /api/login/refresh-token
- POST /api/login/logout
- POST /api/forgot-password/request
- POST /api/forgot-password/reset

Dental Clinic:
- POST /api/patients/upload
- GET /api/user/getSubmittedCases

Admin:
- GET /api/admin/getCases
- GET /api/admin/getRadiologists
- POST /api/admin/assignCase
- GET /api/admin/getAllUsers
- POST /api/admin/createAdmin
- PUT /api/admin/updateUser/{userId}
- DELETE /api/admin/deleteUser/{userId}

Radiologist:
- GET /api/radiologist/getAssignedCases
- POST /api/radiologist/generateReport

Files:
- GET /api/patients/downloadPrescription/{patientId}
- GET /api/patients/downloadImage/{patientId}
- GET /api/patients/downloadReport/{patientId}

Notifications:
- GET /api/notifications/getNotifications
- PUT /api/notifications/mark-as-read?patientId=...
- PUT /api/notifications/clear?patientId=...
- PUT /api/notifications/clear-all

## Configuration
Backend configuration is currently in back-end/Dental-System/src/main/resources/application.properties.
Recommended production setup is to use environment variables instead of committing secrets.

Common Spring environment variables:
- SPRING_DATASOURCE_URL
- SPRING_DATASOURCE_USERNAME
- SPRING_DATASOURCE_PASSWORD
- JWT_SECRET
- JWT_EXPIRATION
- JWT_REFRESH_EXPIRATION
- SPRING_MAIL_USERNAME
- SPRING_MAIL_PASSWORD
- FILE_UPLOAD_DIR

Frontend API base URL:
- front-end/dental-application/src/utils/api.js uses http://localhost:8080/api
- For production, move this to an environment variable (REACT_APP_API_URL).

## Running Locally
Backend:
1. Create a MySQL database (default name: dental-system_db).
2. Configure database and mail settings in application.properties or environment variables.
3. From back-end/Dental-System:
   - ./mvnw spring-boot:run

Frontend:
1. From front-end/dental-application:
   - npm install
   - npm start

## Tests
Backend:
- ./mvnw test

Frontend:
- npm test

## Deployment Notes
- Use HTTPS so secure cookies are set correctly.
- Store JWT secrets, DB credentials, and mail credentials in a secrets manager.
- Consider moving uploads to object storage (S3, Azure Blob, etc.).
- Configure CORS for the production frontend domain.
