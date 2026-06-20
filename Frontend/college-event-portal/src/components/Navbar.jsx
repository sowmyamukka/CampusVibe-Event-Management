import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);

    const storedUser = JSON.parse(
      localStorage.getItem("user")
    );

    setUser(storedUser);
  }, [location]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path;

  return (
    <nav
      className={`navbar ${
        scrolled ? "scrolled" : ""
      }`}
      id="main-navbar"
    >
      {/* Logo */}

      <Link to="/" className="navbar-brand">
        <span className="brand-icon">🎓</span>
        CampusVibe
      </Link>

      {/* Mobile Toggle */}

      <button
        className="mobile-toggle"
        onClick={() =>
          setMobileOpen(!mobileOpen)
        }
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Links */}

      <div
        className={`navbar-links ${
          mobileOpen ? "open" : ""
        }`}
      >
        <Link
          to="/"
          className={
            isActive("/") ? "active" : ""
          }
        >
          Home
        </Link>

        <Link
          to="/dashboard"
          className={
            isActive("/dashboard")
              ? "active"
              : ""
          }
        >
          Events
        </Link>

        {/* ========================= */}
        {/* STUDENT MENU */}
        {/* ========================= */}

        {user?.role === "student" && (
          <>
            <Link
              to="/history"
              className={
                isActive("/history")
                  ? "active"
                  : ""
              }
            >
              My History
            </Link>

            <Link
              to="/certificates"
              className={
                isActive("/certificates")
                  ? "active"
                  : ""
              }
            >
              Certificates
            </Link>
          </>
        )}

        {/* ========================= */}
        {/* ORGANIZER MENU */}
        {/* ========================= */}

        {user?.role === "organizer" && (
          <>
            <Link
              to="/organizer-dashboard"
              className={
                isActive("/organizer-dashboard")
                  ? "active"
                  : ""
              }
            >
              Dashboard
            </Link>

            <Link
              to="/create-event"
              className={
                isActive("/create-event")
                  ? "active"
                  : ""
              }
            >
              Create Event
            </Link>

            <Link
              to="/manage-events"
              className={
                isActive("/manage-events")
                  ? "active"
                  : ""
              }
            >
              Manage Events
            </Link>
          </>
        )}

        {/* ========================= */}
        {/* GUEST MENU */}
        {/* ========================= */}

        {!user ? (
          <>
            <Link
              to="/student-login"
              className={
                isActive("/student-login")
                  ? "active"
                  : ""
              }
            >
              Student Login
            </Link>

            <Link
              to="/student-register"
              className={
                isActive("/student-register")
                  ? "active"
                  : ""
              }
            >
              Student Register
            </Link>

            <Link
              to="/organizer-login"
              className={
                isActive("/organizer-login")
                  ? "active"
                  : ""
              }
            >
              Organizer Login
            </Link>

            <Link
              to="/organizer-register"
              className="navbar-btn"
            >
              Organizer Register
            </Link>
          </>
        ) : (
          <>
            <span
              style={{
                color: "#fff",
                fontWeight: 600,
              }}
            >
              👋 {user.name}
            </span>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={logout}
              style={{
                cursor: "pointer",
              }}
            >
              🚪 Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}