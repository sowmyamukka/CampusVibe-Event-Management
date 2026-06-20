# Event Manager Module

## Purpose
The Event Manager module is responsible for creating, viewing, updating, and deleting events.

## Main Working Flow
1. Organizers create an event from the frontend form.
2. The data is sent to the backend.
3. The backend validates and saves the event in MongoDB.
4. Students can view the event list on the dashboard.
5. Organizers can manage events from the admin dashboard.

## Core Backend Files
- `Backend/controllers/eventController.js`
  - `createEvent()` stores new event data.
  - `getAllEvents()` fetches all events in reverse order.
  - `getEventById()` fetches a specific event.
  - `updateEvent()` edits an existing event.
  - `deleteEvent()` removes an event.
- `Backend/routes/eventRoutes.js`
  - `GET /api/events` fetch all events
  - `GET /api/events/:id` fetch one event
  - `POST /api/events` create an event
  - `PUT /api/events/:id` update an event
  - `DELETE /api/events/:id` delete an event
- `Backend/models/Event.js`
  - Defines event fields such as title, category, venue, date, capacity, organizer, and image.

## Frontend Components
- `Frontend/college-event-portal/src/pages/CreateEvent.jsx`
  - Form for entering event details and image preview.
- `Frontend/college-event-portal/src/pages/ManageEvents.jsx`
  - Displays organizer-managed events and lets the organizer delete or view student lists.
- `Frontend/college-event-portal/src/pages/EventDetails.jsx`
  - Shows complete details of a selected event.
- `Frontend/college-event-portal/src/services/eventService.js`
  - Connects frontend pages to event APIs.

## Code Flow Summary
- Organizer submits event form -> `createEvent()` -> event is saved with `organizer` ID.
- Dashboard loads events -> `getAllEvents()` -> frontend displays cards.
- Manage page allows delete -> `deleteEvent()` -> page refreshes after success.

## Notes
- The event image is sent as a preview string or file input value.
- The event is linked to the organizer who created it.
