import axios from "axios";
import { authClient } from "./auth-client";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  withCredentials: true,
});


api.interceptors.request.use(async (config) => {
  try {
    const { data } = await authClient.token();
    if (data?.token) {
      config.headers.Authorization = `Bearer ${data.token}`;
    }
  } catch {
    
  }
  return config;
});

export default api;