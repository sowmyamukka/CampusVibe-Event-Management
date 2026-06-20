import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { DEPARTMENTS, YEARS } from "../data";

export default function StudentRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "",
    year: "",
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
      !form.email ||
      !form.password ||
      !form.rollNumber ||
      !form.department ||
      !form.year
    ) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      await registerUser({
        ...form,
        role: "student",
      });

      alert("Registration Successful");

      navigate("/student-login");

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

      <div className="auth-container">

        <div className="auth-card">

          <div className="auth-icon">
            🎓
          </div>

          <h2>Student Registration</h2>

          <p className="subtitle">
            Create your student account
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                className="form-input"
                value={form.name}
                onChange={(e) =>
                  handleChange(
                    "name",
                    e.target.value
                  )
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                className="form-input"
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
              <label>Roll Number</label>

              <input
                type="text"
                className="form-input"
                value={form.rollNumber}
                onChange={(e) =>
                  handleChange(
                    "rollNumber",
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
                value={form.password}
                onChange={(e) =>
                  handleChange(
                    "password",
                    e.target.value
                  )
                }
              />
            </div>

            <div className="form-row">

              <div className="form-group">

                <label>Department</label>

                <select
                  className="form-select"
                  value={form.department}
                  onChange={(e) =>
                    handleChange(
                      "department",
                      e.target.value
                    )
                  }
                >
                  <option value="">
                    Select Department
                  </option>

                  {DEPARTMENTS.map((dept) => (
                    <option
                      key={dept}
                      value={dept}
                    >
                      {dept}
                    </option>
                  ))}

                </select>

              </div>

              <div className="form-group">

                <label>Year</label>

              <select
  className="form-select"
  value={form.year}
  onChange={(e) =>
    handleChange(
      "year",
      Number(e.target.value)
    )
  }
>
  <option value="">
    Select Year
  </option>

  {YEARS.map((year) => (
    <option
      key={year.value}
      value={year.value}
    >
      {year.label}
    </option>
  ))}
</select>

              </div>

            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{
                width: "100%",
              }}
              disabled={loading}
            >
              {loading
                ? "Creating..."
                : "Create Account"}
            </button>

          </form>

          <div
            style={{
              textAlign: "center",
              marginTop: 25,
            }}
          >
            Already have an account?

            <Link
              to="/student-login"
              style={{
                marginLeft: 6,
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