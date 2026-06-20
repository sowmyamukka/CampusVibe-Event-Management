import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { myRegistrations } from "../services/registrationService";

export default function History() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await myRegistrations();
      setRegistrations(res.registrations || []);
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "Failed to load registration history"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="history-page page-transition">
        <div className="empty-state">
          <div className="empty-icon">⏳</div>
          <h3>Loading Registration History...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page page-transition">
      <div className="dashboard-header">
        <h1>📋 Registration History</h1>
        <p>Track all your registered events</p>
      </div>

      {registrations.length > 0 ? (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Venue</th>
                <th>Date</th>
                <th>Status</th>
                <th>Ticket</th>
              </tr>
            </thead>

            <tbody>
              {registrations.map((reg, index) => (
                <tr key={reg._id}>
                  <td>{index + 1}</td>

                  <td>{reg.event?.title}</td>

                  <td>{reg.event?.venue}</td>

                  <td>
                    {new Date(reg.event?.date).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${reg.attendanceStatus.toLowerCase()}`}
                    >
                      {reg.attendanceStatus}
                    </span>
                  </td>

                  <td>
                    <Link
                      to={`/ticket/${reg._id}`}
                      className="btn btn-secondary btn-sm"
                    >
                      🎫 View Ticket
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📭</div>

          <h3>No Registrations Yet</h3>

          <p>You haven't registered for any events.</p>

          <Link
            to="/dashboard"
            className="btn btn-primary"
          >
            Browse Events
          </Link>
        </div>
      )}
    </div>
  );
}