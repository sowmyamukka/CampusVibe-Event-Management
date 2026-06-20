import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getEventRegistrations } from "../services/registrationService";
import { generateCertificate } from "../services/certificateService";

export default function RegisteredStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const eventId = searchParams.get("eventId");

  useEffect(() => {
    if (eventId) {
      loadStudents();
    }
  }, [eventId]);

  const loadStudents = async () => {
    try {
      const res = await getEventRegistrations(eventId);

      console.log("Registrations:", res.registrations);

      setStudents(res.registrations || []);
    } catch (error) {
      console.log(error);
      alert("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (registration) => {
    try {
      console.log("Registration :", registration);

      const studentId = registration.student?._id;

      // Works for both populated and non-populated event
      const eventId =
        typeof registration.event === "object"
          ? registration.event._id
          : registration.event;

      console.log("Student :", studentId);
      console.log("Event :", eventId);

      const res = await generateCertificate(
        studentId,
        eventId
      );

      alert(res.message);

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to generate certificate"
      );
    }
  };

  if (loading) {
    return (
      <div className="empty-state">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="history-page page-transition">

      <div className="dashboard-header">

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <div>
            <h1>👥 Registered Students</h1>
            <p>Students registered for this event</p>
          </div>

          <Link
            to="/manage-events"
            className="btn btn-secondary"
          >
            ← Back
          </Link>

        </div>

      </div>

      <div style={{ marginBottom: 20 }}>
        <span className="status-badge registered">
          Total Students : {students.length}
        </span>
      </div>

      <div style={{ overflowX: "auto" }}>

        <table className="data-table">

          <thead>

            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Year</th>
              <th>Status</th>
              <th>Certificate</th>
            </tr>

          </thead>

          <tbody>

            {students.length > 0 ? (

              students.map((reg, index) => (

                <tr key={reg._id}>

                  <td>{index + 1}</td>

                  <td>{reg.student?.name}</td>

                  <td>{reg.student?.email}</td>

                  <td>{reg.student?.department}</td>

                  <td>{reg.student?.year}</td>

                  <td>
                    <span className="status-badge registered">
                      Registered
                    </span>
                  </td>

                  <td>

                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleGenerate(reg)}
                    >
                      🏆 Generate
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="7"
                  style={{
                    textAlign: "center",
                    padding: 20,
                  }}
                >
                  No Students Registered
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}