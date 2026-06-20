import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getEvents,
  deleteEvent,
} from "../services/eventService";

export default function ManageEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(res.events || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      const res = await deleteEvent(id);

      alert(res.message);

      loadEvents();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Delete Failed"
      );
    }
  };

  return (
    <div className="manage-events-page page-transition">

      <div className="dashboard-header">

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1>⚙️ Manage Events</h1>

            <p>
              Edit, Delete or View
              Registrations
            </p>
          </div>

          <Link
            to="/create-event"
            className="btn btn-primary"
          >
            ➕ New Event
          </Link>

        </div>

      </div>

      {events.length > 0 ? (

        <div>

          {events.map((event) => (

            <div
              key={event._id}
              className="manage-event-card"
            >

              <img
                src={
                  event.image ||
                  "https://via.placeholder.com/300x200"
                }
                alt={event.title}
                className="manage-event-image"
              />

              <div className="manage-event-info">

                <h3>{event.title}</h3>

                <p>

                  📅{" "}
                  {new Date(
                    event.date
                  ).toLocaleDateString()}

                  {" • "}

                  📍 {event.venue}

                  {" • "}

                  👥 {event.capacity}

                </p>

              </div>

              <div className="manage-event-actions">

                <Link
    to={`/registered-students?eventId=${event._id}`}
    className="btn btn-secondary btn-sm"
>
    👥 Students
</Link>

                <button
                  className="btn btn-secondary btn-sm"
                >
                  ✏️ Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleDelete(event._id)
                  }
                >
                  🗑️ Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="empty-state">

          <div className="empty-icon">
            📭
          </div>

          <h3>No Events</h3>

          <p>
            Create your first event.
          </p>

          <Link
            to="/create-event"
            className="btn btn-primary"
          >
            Create Event
          </Link>

        </div>

      )}

    </div>
  );
}