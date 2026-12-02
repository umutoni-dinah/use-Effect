import axios from "axios";




export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
});

// Keep request and response handling in one place, as in the Week 6 example.
api.interceptors.request.use((config) => config);
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
