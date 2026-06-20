import API from "../api/api";

// Student Dashboard
export const studentDashboard = async () => {
  const res = await API.get("/dashboard/student");
  return res.data;
};

// Organizer Dashboard
export const organizerDashboard = async () => {
  const res = await API.get("/dashboard/organizer");
  return res.data;
};