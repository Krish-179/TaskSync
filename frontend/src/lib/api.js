import axios from "axios";
import { getRefreshToken } from "../services/auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

// Attach auth token automatically once auth (Phase 3) is wired up
api.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("tasksync_access_token") ||
    sessionStorage.getItem("tasksync_access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // Prevent infinite loop
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const storage = localStorage.getItem("tasksync_refresh_token")
        ? localStorage
        : sessionStorage;

      const refresh = storage.getItem("tasksync_refresh_token");

      if (!refresh) {
        return Promise.reject(error);
      }

      try {
        const response = await getRefreshToken({ refresh });

        const newAccess = response.data.access;

        storage.setItem("tasksync_access_token", newAccess);

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;

        return api(originalRequest);
      } catch (refreshError) {
        storage.removeItem("tasksync_access_token");
        storage.removeItem("tasksync_refresh_token");

        // Redirect to login
        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
