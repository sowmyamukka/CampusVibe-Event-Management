import API from "../api/api";

// Get All Events
export const getEvents = async () => {
  const res = await API.get("/events");
  return res.data;
};

// Get Event By ID
export const getEventById = async (id) => {
  const res = await API.get(`/events/${id}`);
  return res.data;
};

// Create Event
export const createEvent = async (data) => {
  const res = await API.post("/events", data);
  return res.data;
};

// Update Event
export const updateEvent = async (id, data) => {
  const res = await API.put(`/events/${id}`, data);
  return res.data;
};

// Delete Event
export const deleteEvent = async (id) => {
  const res = await API.delete(`/events/${id}`);
  return res.data;
};