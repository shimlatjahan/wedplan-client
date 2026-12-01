import axios from "axios";
import { authClient } from "./auth-client";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  withCredentials: true,
});

// প্রতিটি Express API রিকোয়েস্টের আগে Better Auth থেকে JWT নিয়ে Header-এ বসাবে
api.interceptors.request.use(async (config) => {
  try {
    const { data } = await authClient.token();
    if (data?.token) {
      config.headers.Authorization = `Bearer ${data.token}`;
    }
  } catch {
    // Public route হলে টোকেন না থাকলেও চলবে
  }
  return config;
});

export default api;