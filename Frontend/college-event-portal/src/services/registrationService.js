import API from "../api/api";

// ================================
// Register for Event
// ================================
export const registerEvent = async (eventId) => {
  const res = await API.post("/registrations", {
    eventId,
  });

  return res.data;
};

// ================================
// Get My Registrations
// ================================
export const myRegistrations = async () => {
  const res = await API.get("/registrations/my");
  return res.data;
};

// ================================
// Get Single Registration (Ticket)
// ================================
export const getRegistration = async (id) => {
  const res = await API.get(`/registrations/${id}`);
  return res.data;
};

// ================================
// Organizer - View Event Registrations
// ================================
export const getEventRegistrations = async (eventId) => {
  const res = await API.get(
    `/registrations/event/${eventId}`
  );

  return res.data;
};

// ================================
// Cancel Registration
// ================================
export const cancelRegistration = async (id) => {
  const res = await API.delete(
    `/registrations/${id}`
  );

  return res.data;
};