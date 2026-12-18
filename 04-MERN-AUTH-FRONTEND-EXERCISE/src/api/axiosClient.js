
import axios from "axios";
import { authEvents } from "./authEvents";

const api = axios.create({
  baseURL: "https://mern-exercise-3-bank-loan-api.onrender.com/api",
  withCredentials: true
});

api.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status;
    const url = error.config?.url || "";

    const skip = [
      "/auth/login",
      "/auth/register",
      "/auth/logout"
    ].some(path => url.includes(path)) ||
      error.config?.skipAuthRedirect;

    if (status === 401 && !skip) {
      authEvents.onUnauthorized?.();
    }

    return Promise.reject(error);
  }
);

export default api;
