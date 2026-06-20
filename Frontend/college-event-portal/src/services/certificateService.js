import API from "../api/api";

// Student Certificates
export const getCertificates = async (studentId) => {
  const res = await API.get(`/certificates/student/${studentId}`);
  return res.data;
};

// Generate Certificate (Organizer)
export const generateCertificate = async (studentId, eventId) => {
  const res = await API.post("/certificates/generate", {
    studentId,
    eventId,
  });

  return res.data;
};