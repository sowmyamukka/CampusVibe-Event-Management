import { useLocation, Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";

export default function RegistrationSuccess() {
  const location = useLocation();

  const { registration, event } = location.state || {};

  if (!registration) {
    return (
      <div className="success-page page-transition">
        <div className="empty-state">
          <div className="empty-icon">🤔</div>

          <h3>No Registration Found</h3>

          <p>Please register for an event first.</p>

          <Link
            to="/dashboard"
            className="btn btn-primary"
          >
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  const user = JSON.parse(localStorage.getItem("user"));

  const qrData = JSON.stringify({
    registrationId: registration._id,
    student: user.name,
    email: user.email,
    event: event.title,
    date: event.date,
  });

  return (
    <div className="success-page page-transition">

      <div className="success-card">

        <div className="success-icon">
          🎉
        </div>

        <h2>Registration Successful!</h2>

        <p>
          You have successfully registered for
        </p>

        <h3
          style={{
            margin: "10px 0",
            color: "#6366f1",
          }}
        >
          {event.title}
        </h3>

        <div className="ticket-id">
          Registration ID
          <br />

          <strong>
            {registration._id}
          </strong>
        </div>

        <div
          className="qr-container"
          style={{
            marginTop: "25px",
            marginBottom: "25px",
          }}
        >
          <QRCodeSVG
            value={qrData}
            size={180}
            level="H"
          />
        </div>

        <p
          style={{
            color: "#777",
          }}
        >
          Show this QR code at the event entrance.
        </p>

        <div
          style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            marginTop: "25px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to={`/ticket/${registration._id}`}
            state={{
              registration,
              event,
            }}
            className="btn btn-primary"
          >
            🎫 View Ticket
          </Link>

          <Link
            to="/history"
            className="btn btn-secondary"
          >
            📋 Registration History
          </Link>
        </div>

      </div>

    </div>
  );
}