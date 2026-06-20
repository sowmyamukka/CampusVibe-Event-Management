import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventById } from "../services/eventService";
import { registerEvent } from "../services/registrationService";

export default function Registration() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    try {
      const res = await getEventById(id);
      setEvent(res.event);
    } catch (error) {
      console.log(error);
      alert("Event not found");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      const res = await registerEvent(id);

      alert(res.message);

      navigate("/registration-success", {
        state: {
          registration: res.registration,
          event: event,
        },
      });

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  if (loading) {
    return (
      <div className="empty-state">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="empty-state">
        <h2>Event Not Found</h2>
      </div>
    );
  }

  return (
    <div className="registration-page page-transition">

      <div className="registration-card">

        <div style={{ textAlign: "center" }}>
          <div className="auth-icon">📝</div>

          <h2>Event Registration</h2>

          <p>{event.title}</p>
        </div>

        <div
          style={{
            marginTop: "30px",
            lineHeight: "2",
          }}
        >
          <p>
            <strong>Category :</strong> {event.category}
          </p>

          <p>
            <strong>Venue :</strong> {event.venue}
          </p>

          <p>
            <strong>Date :</strong>{" "}
            {new Date(event.date).toLocaleDateString()}
          </p>

          <p>
            <strong>Time :</strong> {event.time}
          </p>

          <p>
            <strong>Capacity :</strong> {event.capacity}
          </p>
        </div>

        <button
          className="btn btn-accent btn-lg"
          style={{
            width: "100%",
            marginTop: "30px",
          }}
          onClick={handleRegister}
        >
          🚀 Confirm Registration
        </button>

      </div>

    </div>
  );
}