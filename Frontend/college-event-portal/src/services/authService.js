import API from "../api/api";

// ===============================
// Register
// ===============================
export const registerUser = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};

// ===============================
// Login
// ===============================
export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );
  }

  return res.data;
};

// ===============================
// Profile
// ===============================
export const getProfile = async () => {
  const res = await API.get("/auth/profile");
  return res.data;
};

// ===============================
// Current User
// ===============================
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

// ===============================
// Token
// ===============================
export const getToken = () => {
  return localStorage.getItem("token");
};

// ===============================
// Logout
// ===============================
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};