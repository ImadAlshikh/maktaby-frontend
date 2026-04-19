// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import axiosInstance from "@/lib/axios";
// import { useToast } from "@/components/common/Toast";
// import { useQueryClient } from "@tanstack/react-query";

// /**
//  * Registers an Axios response interceptor that:
//  * - Shows a toast for every API error using the translated `error.userMessage`
//  * - On 401: clears the token, resets the query cache, and redirects to /signin
//  *
//  * Must be called inside the React tree (below both <QueryClientProvider>
//  * and <ToastProvider>), e.g. in ProtectedLayout.
//  */
// export function useAxiosInterceptors() {
//   const { show } = useToast();
//   const router = useRouter();
//   const queryClient = useQueryClient();

//   useEffect(() => {
//     const interceptorId = axiosInstance.interceptors.response.use(
//       (response) => response,
//       (error) => {
//         const status = error?.response?.status;
//         const message: string =
//           error?.userMessage ?? "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.";

//         if (status === 401) {
//           // Session expired — clean up and redirect
//           localStorage.removeItem("token");
//           queryClient.clear();
//           show("انتهت جلستك. يرجى تسجيل الدخول مرة أخرى.", "warning");
//           router.push("/signin");
//         } else {
//           show(message, status === 403 ? "warning" : "error");
//         }

//         return Promise.reject(error);
//       },
//     );

//     // Clean up interceptor when component unmounts
//     return () => {
//       axiosInstance.interceptors.response.eject(interceptorId);
//     };
//   }, [show, router, queryClient]);
// }
