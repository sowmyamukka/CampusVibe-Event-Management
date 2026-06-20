import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../data";
import { createEvent } from "../services/eventService";

export default function CreateEvent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    venue: "",
    date: "",
    time: "",
    maxParticipants: "",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });

    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: "",
      });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setForm({
        ...form,
        image: file,
      });

      const reader = new FileReader();

      reader.onloadend = () => {
        setImagePreview(reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Required";
    if (!form.category) newErrors.category = "Required";
    if (!form.description.trim()) newErrors.description = "Required";
    if (!form.venue.trim()) newErrors.venue = "Required";
    if (!form.date) newErrors.date = "Required";
    if (!form.time) newErrors.time = "Required";
    if (!form.maxParticipants) newErrors.maxParticipants = "Required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const eventData = {
        title: form.name,
        description: form.description,
        category: form.category,
        venue: form.venue,
        date: form.date,
        time: form.time,
        capacity: Number(form.maxParticipants),
        image: imagePreview || "",
      };

      const res = await createEvent(eventData);

      alert(res.message || "Event Created Successfully!");

      setForm({
        name: "",
        category: "",
        description: "",
        venue: "",
        date: "",
        time: "",
        maxParticipants: "",
        image: null,
      });

      setImagePreview(null);

      navigate("/organizer-dashboard");

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to create event"
      );
    }
  };

  return (
    <div className="create-event-page page-transition">
      <div className="create-event-card">

        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div className="auth-icon">🎪</div>

          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              marginBottom: "8px",
            }}
          >
            Create New Event
          </h2>

          <p
            style={{
              color: "var(--text-secondary)",
            }}
          >
            Fill in the details to publish a new event
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Event Name</label>

            <input
              type="text"
              className="form-input"
              placeholder="TechHack 2026"
              value={form.name}
              onChange={(e) =>
                handleChange("name", e.target.value)
              }
            />

            {errors.name && (
              <span style={{ color: "red" }}>
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Category</label>

              <select
                className="form-select"
                value={form.category}
                onChange={(e) =>
                  handleChange("category", e.target.value)
                }
              >
                <option value="">Select</option>

                {CATEGORIES.filter(
                  (c) => c.id !== "all"
                ).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.name}
                  </option>
                ))}
              </select>

              {errors.category && (
                <span style={{ color: "red" }}>
                  {errors.category}
                </span>
              )}
            </div>

            <div className="form-group">
              <label>Max Participants</label>

              <input
                type="number"
                className="form-input"
                value={form.maxParticipants}
                onChange={(e) =>
                  handleChange(
                    "maxParticipants",
                    e.target.value
                  )
                }
              />

              {errors.maxParticipants && (
                <span style={{ color: "red" }}>
                  {errors.maxParticipants}
                </span>
              )}
            </div>

          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              className="form-input"
              rows="4"
              value={form.description}
              onChange={(e) =>
                handleChange(
                  "description",
                  e.target.value
                )
              }
            />

            {errors.description && (
              <span style={{ color: "red" }}>
                {errors.description}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Venue</label>

            <input
              type="text"
              className="form-input"
              value={form.venue}
              onChange={(e) =>
                handleChange("venue", e.target.value)
              }
            />

            {errors.venue && (
              <span style={{ color: "red" }}>
                {errors.venue}
              </span>
            )}
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Date</label>

              <input
                type="date"
                className="form-input"
                value={form.date}
                onChange={(e) =>
                  handleChange("date", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Time</label>

              <input
                type="time"
                className="form-input"
                value={form.time}
                onChange={(e) =>
                  handleChange("time", e.target.value)
                }
              />
            </div>

          </div>

          <div className="form-group">

            <label>Event Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  width: "100%",
                  marginTop: "15px",
                  borderRadius: "10px",
                }}
              />
            )}

          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: "100%" }}
          >
            🚀 Create Event
          </button>

        </form>

      </div>
    </div>
  );
}