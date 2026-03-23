import { AxiosError } from "axios";

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

export const getErrorMessage = (error: any): string => {
  // Axios error
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // Custom error message in response
  if (error?.response?.data?.error) {
    return error.response.data.error;
  }

  // Generic HTTP errors
  if (error?.response?.status) {
    const statusCode = error.response.status;

    switch (statusCode) {
      case 400:
        return "البيانات المرسلة غير صحيحة. يرجى التحقق من جميع الحقول.";
      case 401:
        return "جلستك انتهت. يرجى تسجيل الدخول مرة أخرى.";
      case 403:
        return "ليس لديك الصلاحية لتنفيذ هذا الإجراء.";
      case 404:
        return "البيان المطلوب غير موجود.";
      case 409:
        return "هذا البريد الإلكتروني موجود بالفعل. يرجى استخدام بريد آخر.";
      case 500:
        return "حدث خطأ في الخادم. يرجى المحاولة لاحقاً.";
      case 503:
        return "الخدمة غير متوفرة حالياً. يرجى المحاولة لاحقاً.";
      default:
        return "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.";
    }
  }

  // Network errors
  if (error?.message === "Network Error") {
    return "خطأ في الاتصال. يرجى التحقق من اتصالك بالإنترنت.";
  }

  // Generic message
  return "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.";
};

export const normalizeError = (error: any): ApiError => {
  return {
    message: getErrorMessage(error),
    statusCode: error?.response?.status || 500,
    error: error?.response?.data?.error,
  };
};
