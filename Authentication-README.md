# Authentication Module

## Purpose
The Authentication module handles user signup, login, JWT creation, and protected access for both students and organizers.

## Main Working Flow
1. A user submits registration or login details from the frontend.
2. The backend validates inputs and checks the database.
3. Passwords are hashed using `bcryptjs`.
4. A JWT token is generated and returned to the client.
5. The frontend stores the token and user details in local storage.
6. Protected routes use the token to allow or block access.

## Core Backend Files
- `Backend/controllers/authController.js`
  - `register()` checks email uniqueness, validates student/organizer fields, hashes password, and creates the user.
  - `login()` verifies email/password and returns a JWT.
  - `getProfile()` retrieves the logged-in user's profile.
- `Backend/routes/authRoutes.js`
  - `/api/auth/register` for registration
  - `/api/auth/login` for login
  - `/api/auth/profile` for authenticated profile fetch
- `Backend/middleware/authMiddleware.js`
  - Verifies the Bearer token from request headers.
- `Backend/middleware/roleMiddleware.js`
  - Restricts access based on user role (`student` or `organizer`).
- `Backend/models/User.js`
  - Stores user data, role, and extra profile information.

## Frontend Components
- `Frontend/college-event-portal/src/services/authService.js`
  - Sends authentication requests and saves token/user data.
- `Frontend/college-event-portal/src/components/ProtectedRoute.jsx`
  - Protects pages based on role.
- Login/Register pages:
  - `StudentLogin.jsx`
  - `StudentRegister.jsx`
  - `OrganizerLogin.jsx`
  - `OrganizerRegister.jsx`

## Code Flow Summary
- `register()` -> validates input -> hashes password -> creates user -> returns token.
- `login()` -> checks credentials -> compares password -> returns token.
- `ProtectedRoute` -> reads token from local storage -> allows access only if user is authorized.

## Notes
- JWT secret is stored in `Backend/.env`.
- Tokens are used for protecting all dashboard and registration APIs.
