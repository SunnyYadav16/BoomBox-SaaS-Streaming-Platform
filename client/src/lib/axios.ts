import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "http://localhost:8000/api" : "https://final-project-part-2-boombox.onrender.com/api",
  withCredentials: true,
})