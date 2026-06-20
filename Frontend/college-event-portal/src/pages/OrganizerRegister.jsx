import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

export default function OrganizerRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    organization: "",
    phone: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.organization ||
      !form.phone ||
      !form.email ||
      !form.password
    ) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      await registerUser({
        ...form,
        role: "organizer",
      });

      alert("Organizer Registered Successfully");

      navigate("/organizer-login");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Registration Failed"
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

          <h2>Organizer Registration</h2>

          <p className="subtitle">
            Create your organizer account
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Organizer Name</label>

              <input
                type="text"
                className="form-input"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Organization</label>

              <input
                type="text"
                className="form-input"
                placeholder="College / Club Name"
                value={form.organization}
                onChange={(e) =>
                  handleChange(
                    "organization",
                    e.target.value
                  )
                }
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>

              <input
                type="text"
                className="form-input"
                placeholder="9876543210"
                value={form.phone}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                className="form-input"
                placeholder="example@gmail.com"
                value={form.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <input
                type="password"
                className="form-input"
                placeholder="********"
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
                ? "Creating..."
                : "Create Organizer Account"}
            </button>

          </form>

          <div
            style={{
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            Already have an account?{" "}

            <Link
              to="/organizer-login"
              style={{
                color: "var(--primary-400)",
                fontWeight: 600,
              }}
            >
              Login
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}