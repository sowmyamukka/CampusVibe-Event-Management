import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getRegistration } from "../services/registrationService";

export default function Ticket() {
  const { id } = useParams();

  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTicket();
  }, []);

  const loadTicket = async () => {
    try {
      const res = await getRegistration(id);
      setRegistration(res.registration);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="ticket-page page-transition">
        <div className="empty-state">
          <div className="empty-icon">⏳</div>
          <h3>Loading Ticket...</h3>
        </div>
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="ticket-page page-transition">
        <div className="empty-state">
          <div className="empty-icon">🎫</div>

          <h3>Ticket Not Found</h3>

          <p>This ticket does not exist.</p>

          <Link
            to="/history"
            className="btn btn-primary"
          >
            Registration History
          </Link>
        </div>
      </div>
    );
  }

  const event = registration.event;
  const student = registration.student;

  const qrData = JSON.stringify({
    registrationId: registration._id,
    student: student.name,
    email: student.email,
    department: student.department,
    year: student.year,
    event: event.title,
    venue: event.venue,
    date: event.date,
    time: event.time,
  });

  return (
    <div className="ticket-page page-transition">

      <div className="ticket-card">

        <div className="ticket-header">
          <h2>🎫 Event Ticket</h2>
          <p>{event.title}</p>
        </div>

        <div className="ticket-body">

          <div className="ticket-qr">
            <QRCodeSVG
              value={qrData}
              size={180}
              level="H"
            />
          </div>

          <div className="ticket-divider"></div>

          <div className="ticket-details">

            <div className="ticket-detail-row">
              <span>Registration ID</span>
              <strong>{registration._id}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Student Name</span>
              <strong>{student.name}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Email</span>
              <strong>{student.email}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Department</span>
              <strong>{student.department}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Year</span>
              <strong>{student.year}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Event</span>
              <strong>{event.title}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Venue</span>
              <strong>{event.venue}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Date</span>
              <strong>
                {new Date(event.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </strong>
            </div>

            <div className="ticket-detail-row">
              <span>Time</span>
              <strong>{event.time}</strong>
            </div>

            <div className="ticket-detail-row">
              <span>Attendance</span>
              <strong>{registration.attendanceStatus}</strong>
            </div>

          </div>

        </div>

        <div
          style={{
            display: "flex",
            gap: "15px",
            padding: "25px",
          }}
        >
          <button
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={() => window.print()}
          >
            🖨️ Print Ticket
          </button>

          <Link
            to="/history"
            className="btn btn-secondary"
            style={{
              flex: 1,
              textAlign: "center",
            }}
          >
            📋 History
          </Link>
        </div>

      </div>

    </div>
  );
}