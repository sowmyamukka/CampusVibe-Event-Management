import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { organizerDashboard } from "../services/dashboardService";

export default function OrganizerDashboard() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    certificatesIssued: 0,
    upcomingEvents: 0,
  });

  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await organizerDashboard();

      setStats({
        totalEvents: res.totalEvents,
        totalRegistrations: res.totalRegistrations,
        certificatesIssued: res.certificatesIssued,
        upcomingEvents: res.upcomingEvents,
      });

      setEvents(res.recentEvents || []);
    } catch (error) {
      console.log(error);
      alert("Failed to load organizer dashboard");
    }
  };

  const statCards = [
    {
      label: "Total Events",
      value: stats.totalEvents,
      icon: "🎪",
      color: "#6366f1",
    },
    {
      label: "Total Registrations",
      value: stats.totalRegistrations,
      icon: "👥",
      color: "#22c55e",
    },
    {
      label: "Certificates Issued",
      value: stats.certificatesIssued,
      icon: "📜",
      color: "#ec4899",
    },
    {
      label: "Upcoming Events",
      value: stats.upcomingEvents,
      icon: "📅",
      color: "#f59e0b",
    },
  ];

  return (
    <div className="dashboard-page page-transition">
      <div className="dashboard-header">
        <h1>🛡️ Organizer Dashboard</h1>
        <p>
          Manage your events, registrations and certificates
        </p>
      </div>

      {/* Stats */}
      <div className="stat-cards">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="stat-card"
          >
            <div className="stat-header">
              <div
                className="stat-icon"
                style={{
                  background: `${stat.color}18`,
                  color: stat.color,
                }}
              >
                {stat.icon}
              </div>
            </div>

            <div className="stat-value">
              {stat.value}
            </div>

            <div className="stat-label">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}

      <div style={{ margin: "35px 0" }}>

        <h2>Quick Actions</h2>

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: "20px",
          }}
        >
          <Link
            to="/create-event"
            className="btn btn-primary"
          >
            ➕ Create Event
          </Link>

          <Link
            to="/manage-events"
            className="btn btn-secondary"
          >
            ⚙️ Manage Events
          </Link>

          <Link
            to="/registered-students"
            className="btn btn-secondary"
          >
            👥 Students
          </Link>

        </div>

      </div>

      {/* Recent Events */}

      <div>

        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Recent Events
        </h2>

        <div className="events-grid">

          {events.length > 0 ? (

            events.map((event) => (

              <div
                key={event._id}
                className="event-card"
              >

                <div className="event-card-image">

                  <img
                    src={
                      event.image ||
                      "https://via.placeholder.com/400x250"
                    }
                    alt={event.title}
                  />

                  <span className="event-card-badge">
                    {event.category}
                  </span>

                </div>

                <div className="event-card-body">

                  <h3>{event.title}</h3>

                  <div className="event-meta">

                    <div className="event-meta-item">
                      📅{" "}
                      {new Date(
                        event.date
                      ).toLocaleDateString()}
                    </div>

                    <div className="event-meta-item">
                      📍 {event.venue}
                    </div>

                    <div className="event-meta-item">
                      👥 Capacity : {event.capacity}
                    </div>

                  </div>

                  <div className="event-card-footer">

                    <Link
                      to="/manage-events"
                      className="btn btn-secondary btn-sm"
                    >
                      Manage
                    </Link>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="empty-state">

              <h3>No Events Found</h3>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}