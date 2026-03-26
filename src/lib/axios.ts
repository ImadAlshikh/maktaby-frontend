import axios from "axios";
import { getErrorMessage } from "./error-handler";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
});

axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Attach a user-friendly Arabic message to every rejected error
    if (error.response) {
      error.userMessage = getErrorMessage(error);
    } else if (error.request) {
      error.userMessage = "خطأ في الاتصال. يرجى التحقق من اتصالك بالإنترنت.";
    } else {
      error.userMessage = "حدث خطأ غير متوقع.";
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
