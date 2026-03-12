import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const publicEndpoints = [
    "/register/",
    "/login/",
    "/google-login/",
    "/forgot-password/",
    "/verify-reset-otp/",
    "/reset-password/",
    "/verify-email/", // ← add this
  ];
  const isPublic = publicEndpoints.some((endpoint) =>
    config.url.includes(endpoint),
  );

  if (token && !isPublic) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;
