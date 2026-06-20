# Certifications Module

## Purpose
The Certifications module generates and displays participation certificates for students after they attend or complete events.

## Main Working Flow
1. An organizer generates a certificate for a registered student.
2. The backend checks whether the certificate already exists.
3. It fetches the student and event details.
4. A PDF certificate is created using `pdfkit`.
5. The generated file path is saved in the database.
6. Students can view and download the certificate from the frontend.

## Core Backend Files
- `Backend/controllers/certificateController.js`
  - `generateCertificate()` creates the PDF and stores certificate metadata.
  - `getStudentCertificates()` fetches all certificates for a student.
- `Backend/routes/certificateRoutes.js`
  - `POST /api/certificates/generate` generate certificate
  - `GET /api/certificates/student/:studentId` fetch student certificates
- `Backend/models/Certificate.js`
  - Stores `student`, `event`, `certificateNumber`, issue date, and file URL.

## Frontend Components
- `Frontend/college-event-portal/src/pages/Certificates.jsx`
  - Shows all certificates for the logged-in student.
- `Frontend/college-event-portal/src/pages/RegisteredStudents.jsx`
  - Gives organizers a button to generate certificates for participants.
- `Frontend/college-event-portal/src/services/certificateService.js`
  - Calls backend endpoints for certificate actions.

## Code Flow Summary
- Organizer clicks Generate -> API sends student and event IDs.
- Backend validates -> creates PDF -> saves URL in DB.
- Student opens Certificates page -> API loads all certificate records -> PDF download links appear.

## Notes
- Certificates are stored under `Backend/uploads/certificates`.
- The frontend uses the backend base URL (`http://localhost:5000`) for PDF download links.
