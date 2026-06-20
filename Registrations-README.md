# Registrations Module

## Purpose
The Registrations module allows students to enroll in events and lets organizers see who registered.

## Main Working Flow
1. A student clicks the registration button on an event.
2. The frontend sends the event ID to the backend.
3. The backend checks whether the student already registered.
4. If not, a registration record is created.
5. Students can view their own registration history and ticket details.
6. Organizers can view all students registered for a specific event.

## Core Backend Files
- `Backend/controllers/registrationController.js`
  - `registerEvent()` creates a registration.
  - `getMyRegistrations()` fetches student registrations.
  - `getRegistrationById()` retrieves a single ticket/registration.
  - `getEventRegistrations()` lists students for a given event.
  - `cancelRegistration()` deletes the registration.
- `Backend/routes/registrationRoutes.js`
  - `POST /api/registrations` register student
  - `GET /api/registrations/my` get own registrations
  - `GET /api/registrations/:id` get ticket details
  - `DELETE /api/registrations/:id` cancel registration
  - `GET /api/registrations/event/:eventId` organizer view
- `Backend/models/Registration.js`
  - Prevents duplicate registration using a unique index on student + event.

## Frontend Components
- `Frontend/college-event-portal/src/pages/Registration.jsx`
  - Student registration form/page.
- `Frontend/college-event-portal/src/pages/RegistrationSuccess.jsx`
  - Shows success state after registration.
- `Frontend/college-event-portal/src/pages/History.jsx`
  - Displays past registrations.
- `Frontend/college-event-portal/src/pages/Ticket.jsx`
  - Shows ticket details for a selected registration.
- `Frontend/college-event-portal/src/pages/RegisteredStudents.jsx`
  - Organizer page for viewing registered students.
- `Frontend/college-event-portal/src/services/registrationService.js`
  - Communication layer for registration APIs.

## Code Flow Summary
- Student clicks Register -> `registerEvent()` checks event existence and duplicate records -> creates registration.
- Ticket page loads registration by ID -> ensures student is allowed to view only their own ticket.
- Organizer page loads all students for an event.

## Notes
- The registration schema stores attendance status as `Pending`, `Present`, or `Absent`.
- Duplicate registration is blocked by database-level uniqueness.
