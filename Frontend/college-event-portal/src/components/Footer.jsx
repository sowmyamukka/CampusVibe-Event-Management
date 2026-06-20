import { Link } from "react-router-dom";

export default function Footer() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <footer className="footer" id="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>🎓 CampusVibe</h3>

          <p>
            Your one-stop portal for discovering and managing
            college events. From hackathons to cultural fests,
            never miss an opportunity.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/dashboard">Events</Link>

          {user?.role === "student" && (
            <>
              <Link to="/history">My History</Link>
              <Link to="/certificates">Certificates</Link>
            </>
          )}
        </div>

        <div className="footer-col">
          <h4>Student</h4>

          {!user ? (
            <Link to="/student-login">Student Login</Link>
          ) : (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/history">History</Link>
            </>
          )}
        </div>

        <div className="footer-col">
          <h4>Organizer</h4>

          {!user ? (
            <Link to="/organizer-login">
              Organizer Login
            </Link>
          ) : (
            <>
              <Link to="/organizer-dashboard">
                Dashboard
              </Link>

              <Link to="/create-event">
                Create Event
              </Link>

              <Link to="/manage-events">
                Manage Events
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © 2026 CampusVibe. All rights reserved under at NSRIT.
        </span>

        <span>
          Built with ❤️ using MERN Stack
        </span>
      </div>
    </footer>
  );
}