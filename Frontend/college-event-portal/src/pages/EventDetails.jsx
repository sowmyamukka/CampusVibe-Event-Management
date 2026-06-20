import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEventById } from "../services/eventService";

export default function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    try {
      const res = await getEventById(id);

      setEvent(res.event);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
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
      <div className="event-details-page">
        <div className="empty-state">
          <div className="empty-icon">😕</div>

          <h3>Event Not Found</h3>

          <Link to="/dashboard" className="btn btn-primary">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="event-details-page page-transition">

      <div className="event-details-hero">

        <img
          src={event.image || "https://via.placeholder.com/1200x400"}
          alt={event.title}
        />

        <div className="overlay">
          <span className="category-tag">
            {event.category}
          </span>

          <h1>{event.title}</h1>
        </div>

      </div>

      <div className="event-details-content">

        <div>

          <div className="event-description">

            <h2>About This Event</h2>

            <p>{event.description}</p>

          </div>

        </div>

        <div className="event-sidebar">

          <div className="event-info-card">

            <h3>Event Details</h3>

            <div className="info-row">
              📅 {new Date(event.date).toLocaleDateString()}
            </div>

            <div className="info-row">
              🕒 {event.time}
            </div>

            <div className="info-row">
              📍 {event.venue}
            </div>

            <div className="info-row">
              👥 Capacity : {event.capacity}
            </div>

          </div>

          <Link
            to={`/register/${event._id}`}
            className="btn btn-primary btn-lg"
            style={{ width: "100%", textAlign: "center" }}
          >
            Register Now 🚀
          </Link>

          <Link
            to="/dashboard"
            className="btn btn-secondary"
            style={{ width: "100%", textAlign: "center" }}
          >
            ← Back to Events
          </Link>

        </div>

      </div>

    </div>
  );
}