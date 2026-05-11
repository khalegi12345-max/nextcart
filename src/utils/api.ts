import axios from "axios";

// Global axios instance
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

// Token interceptor (Zustand hook نمی‌شه global، پس manual استفاده کن)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nextcart-auth")
    ? JSON.parse(localStorage.getItem("nextcart-auth") || "{}").state?.token
    : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("nextcart-auth");
      window.location.href = "/auth";
    }
    return Promise.reject(error);
  }
);