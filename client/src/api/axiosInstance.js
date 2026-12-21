import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true, // sends and receives HTTP-only JWT cookies
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
