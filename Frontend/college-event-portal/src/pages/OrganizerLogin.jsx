import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function OrganizerLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email: form.email,
        password: form.password,
      });

      if (res.user.role !== "organizer") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setError("This account is not an Organizer.");
        return;
      }

      alert("Organizer Login Successful");

      navigate("/organizer-dashboard");

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Invalid Email or Password"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="auth-page page-transition">

      <div className="animated-bg"></div>

      <div className="auth-container">

        <div className="auth-card">

          <div className="auth-icon">
            🛡️
          </div>

          <h2>Organizer Login</h2>

          <p className="subtitle">
            Manage your events and registrations
          </p>

          {error && (
            <div
              style={{
                background: "#fee2e2",
                color: "#dc2626",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "20px",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>Email</label>

              <input
                type="email"
                className="form-input"
                placeholder="Enter Email"
                value={form.email}
                onChange={(e) =>
                  handleChange(
                    "email",
                    e.target.value
                  )
                }
              />

            </div>

            <div className="form-group">

              <label>Password</label>

              <input
                type="password"
                className="form-input"
                placeholder="Enter Password"
                value={form.password}
                onChange={(e) =>
                  handleChange(
                    "password",
                    e.target.value
                  )
                }
              />

            </div>

            <button
              type="submit"
              className="btn btn-accent btn-lg"
              style={{
                width: "100%",
              }}
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login as Organizer"}
            </button>

          </form>

          <div
            style={{
              textAlign: "center",
              marginTop: "30px",
              fontSize: "15px",
            }}
          >

            <p>
              Don't have an organizer account?
            </p>

            <Link
              to="/organizer-register"
              style={{
                color: "#6366f1",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Create Organizer Account
            </Link>

            <br />
            <br />

            <span>
              Are you a Student?
            </span>

            <Link
              to="/student-login"
              style={{
                marginLeft: "8px",
                color: "#6366f1",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Student Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}