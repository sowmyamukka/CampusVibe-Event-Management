import { useEffect, useState } from "react";
import { getCertificates } from "../services/certificateService";

const BASE_URL = "http://localhost:5000"; // Change if backend port is different

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setLoading(false);
        return;
      }

      const res = await getCertificates(user._id);

      setCertificates(res.certificates || []);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to load certificates."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="certificates-page page-transition">
        <div className="empty-state">
          <div className="empty-icon">⏳</div>
          <h3>Loading Certificates...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="certificates-page page-transition">

      <div className="dashboard-header">
        <h1>🏅 My Certificates</h1>
        <p>Download your participation certificates</p>
      </div>

      {certificates.length > 0 ? (

        <div className="certificates-grid">

          {certificates.map((cert) => (

            <div
              key={cert._id}
              className="certificate-card"
            >

              <div className="certificate-preview">

                <div className="cert-icon">
                  🏆
                </div>

                <h3>{cert.event?.title}</h3>

                <span className="cert-type">
                  Participation Certificate
                </span>

              </div>

              <div className="certificate-body">

                <h4>{cert.event?.title}</h4>

                <p>
                  📅{" "}
                  {new Date(cert.issueDate).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </p>

                <p>
                  <strong>Certificate No.</strong>

                  <br />

                  {cert.certificateNumber}
                </p>

                {cert.certificateUrl ? (

                  <a
                    href={`${BASE_URL}${cert.certificateUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{
                      width: "100%",
                      display: "block",
                      textAlign: "center",
                      textDecoration: "none",
                    }}
                  >
                    📄 Download PDF
                  </a>

                ) : (

                  <button
                    className="btn btn-secondary"
                    style={{ width: "100%" }}
                    disabled
                  >
                    PDF Not Available
                  </button>

                )}

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="empty-state">

          <div className="empty-icon">
            📜
          </div>

          <h3>No Certificates Yet</h3>

          <p>
            Attend events and wait for the organizer
            to issue your certificate.
          </p>

        </div>

      )}

    </div>
  );
}