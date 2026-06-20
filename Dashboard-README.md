# Dashboard Module

## Purpose
The Dashboard module provides role-based summaries for students and organizers.

## Main Working Flow
1. The frontend requests dashboard data from the backend.
2. The backend calculates counts and recent records.
3. The result is shown as statistics and event lists.
4. Different dashboards display different information depending on the logged-in role.

## Core Backend Files
- `Backend/controllers/dashboardController.js`
  - `studentDashboard()` returns student registration count and upcoming registrations.
  - `organizerDashboard()` returns totals for events, registrations, certificates, and upcoming events.
- `Backend/routes/dashboardRoutes.js`
  - `GET /api/dashboard/student` for student dashboard
  - `GET /api/dashboard/organizer` for organizer dashboard

## Frontend Components
- `Frontend/college-event-portal/src/pages/Dashboard.jsx`
  - Student-facing event listing page with search and category filters.
- `Frontend/college-event-portal/src/pages/OrganizerDashboard.jsx`
  - Organizer statistics cards, quick actions, and recent events.
- `Frontend/college-event-portal/src/services/dashboardService.js`
  - Connects frontend pages to dashboard APIs.
- `Frontend/college-event-portal/src/components/SearchBar.jsx`
  - Search input used in the dashboard.
- `Frontend/college-event-portal/src/components/EventCard.jsx`
  - Displays event preview cards.

## Code Flow Summary
- Student dashboard fetches registration data and loads upcoming events.
- Organizer dashboard fetches counts such as total events and issued certificates.
- The `Dashboard.jsx` page filters events by title, venue, and category.

## Notes
- The student dashboard is mainly used for browsing and tracking event participation.
- The organizer dashboard gives quick operational control over events and certificates.
