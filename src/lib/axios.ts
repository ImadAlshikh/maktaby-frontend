import axios from "axios";
import { getErrorMessage } from "./error-handler";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
});

axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    const tenantId = localStorage.getItem("tenantId");
    const isAdmin = localStorage.getItem("isAdmin");

    token && (config.headers.Authorization = `Bearer ${token}`);
    userId && (config.headers["x-user-id"] = userId);
    tenantId && (config.headers["x-tenant-id"] = tenantId);
    isAdmin && (config.headers["x-admin"] = isAdmin);
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Attach a user-friendly Arabic message to every rejected error
    if (error.response) {
      error.userMessage = getErrorMessage(error);
      // When forbidden access
      if (error.response.status === 403) {
        window.location.href = "/forbidden";
      }
    } else if (error.request) {
      error.userMessage = "خطأ في الاتصال. يرجى التحقق من اتصالك بالإنترنت.";
    } else {
      error.userMessage = "حدث خطأ غير متوقع.";
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
