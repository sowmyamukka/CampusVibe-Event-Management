import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email: form.email,
        password: form.password,
      });

      if (res.user.role !== "student") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setError("This account is not a Student.");
        return;
      }

      alert("Login Successful");

      navigate("/dashboard");

    } catch (err) {

      setError(
        err.response?.data?.message ||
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
            🎓
          </div>

          <h2>Student Login</h2>

          <p className="subtitle">
            Access your event dashboard
          </p>

          {error && (
            <div
              style={{
                padding: "12px",
                marginBottom: "20px",
                background: "#ffebee",
                color: "#d32f2f",
                borderRadius: "8px",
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
                placeholder="student@gmail.com"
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
              className="btn btn-primary btn-lg"
              style={{ width: "100%" }}
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login as Student"}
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
              Don't have a student account?
            </p>

            <Link
              to="/student-register"
              style={{
                color: "#6366f1",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Create Student Account
            </Link>

            <br />
            <br />

            <span>
              Are you an Organizer?
            </span>

            <Link
              to="/organizer-login"
              style={{
                marginLeft: "8px",
                color: "#6366f1",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Organizer Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}