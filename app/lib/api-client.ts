import axios from "axios";

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      "Unable to reach the Vick Jacobs Atelier service.";
    return Promise.reject(new Error(message));
  }
);
