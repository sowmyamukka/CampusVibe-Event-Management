import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";

import StudentLogin from "./pages/StudentLogin";
import StudentRegister from "./pages/StudentRegister";

import OrganizerLogin from "./pages/OrganizerLogin";
import OrganizerRegister from "./pages/OrganizerRegister";

import Dashboard from "./pages/Dashboard";
import EventDetails from "./pages/EventDetails";
import Registration from "./pages/Registration";
import RegistrationSuccess from "./pages/RegistrationSuccess";
import History from "./pages/History";
import Ticket from "./pages/Ticket";
import Certificates from "./pages/Certificates";

import OrganizerDashboard from "./pages/OrganizerDashboard";
import CreateEvent from "./pages/CreateEvent";
import ManageEvents from "./pages/ManageEvents";
import RegisteredStudents from "./pages/RegisteredStudents";

export default function App() {
  return (
    <div className="app">

      <div className="animated-bg"></div>

      <Navbar />

      <main>

        <Routes>

          {/* ================= PUBLIC ================= */}

          <Route path="/" element={<Home />} />

          <Route
            path="/student-login"
            element={<StudentLogin />}
          />

          <Route
            path="/student-register"
            element={<StudentRegister />}
          />

          <Route
            path="/organizer-login"
            element={<OrganizerLogin />}
          />

          <Route
            path="/organizer-register"
            element={<OrganizerRegister />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/event/:id"
            element={<EventDetails />}
          />

          {/* ================= STUDENT ================= */}

          <Route
            path="/register/:id"
            element={
              <ProtectedRoute role="student">
                <Registration />
              </ProtectedRoute>
            }
          />

          <Route
            path="/registration-success"
            element={
              <ProtectedRoute role="student">
                <RegistrationSuccess />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute role="student">
                <History />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ticket/:id"
            element={
              <ProtectedRoute role="student">
                <Ticket />
              </ProtectedRoute>
            }
          />

          <Route
            path="/certificates"
            element={
              <ProtectedRoute role="student">
                <Certificates />
              </ProtectedRoute>
            }
          />

          {/* ================= ORGANIZER ================= */}

          <Route
            path="/organizer-dashboard"
            element={
              <ProtectedRoute role="organizer">
                <OrganizerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/create-event"
            element={
              <ProtectedRoute role="organizer">
                <CreateEvent />
              </ProtectedRoute>
            }
          />

          <Route
            path="/manage-events"
            element={
              <ProtectedRoute role="organizer">
                <ManageEvents />
              </ProtectedRoute>
            }
          />

          <Route
            path="/registered-students"
            element={
              <ProtectedRoute role="organizer">
                <RegisteredStudents />
              </ProtectedRoute>
            }
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
}