import { Link } from "react-router-dom";

export default function EventCard({ event, index }) {
  return (
    <div
      className="event-card animate-fadeInUp"
      style={{ animationDelay: `${index * 0.08}s` }}
      id={`event-card-${event._id}`}
    >
      <div
        className="event-card-image"
        style={{ position: "relative" }}
      >
        <img
          src={
            event.image && event.image !== ""
              ? event.image
              : "https://via.placeholder.com/400x250?text=Event"
          }
          alt={event.title}
          loading="lazy"
        />

        <span className="event-card-badge">
          {event.category}
        </span>
      </div>

      <div className="event-card-body">
        <h3>{event.title}</h3>

        <div className="event-meta">
          <div className="event-meta-item">
            <span className="meta-icon">📅</span>

            <span>
              {new Date(event.date).toLocaleDateString(
                "en-IN",
                {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                }
              )}
            </span>
          </div>

          <div className="event-meta-item">
            <span className="meta-icon">📍</span>

            <span>{event.venue}</span>
          </div>

          <div className="event-meta-item">
            <span className="meta-icon">🕐</span>

            <span>{event.time}</span>
          </div>
        </div>

        <div className="event-card-footer">
          <span className="seats-badge">
            Capacity : {event.capacity}
          </span>

          <Link
            to={`/event/${event._id}`}
            className="btn btn-primary btn-sm"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}