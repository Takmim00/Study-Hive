"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import useAuth from "./useAuth";

const axiosSecure = axios.create({
  baseURL: "/api",
});

const useAxiosSecure = () => {
  const router = useRouter();
  const { logOut } = useAuth();

  useEffect(() => {
    const reqInterceptor = axiosSecure.interceptors.request.use(
      function (config) {
        if (typeof window !== "undefined") {
          const token = localStorage.getItem("access-token");
          if (token) {
            config.headers.authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      function (error) {
        return Promise.reject(error);
      }
    );

    const resInterceptor = axiosSecure.interceptors.response.use(
      (res) => res,
      async (error) => {
        const status = error?.response?.status;
        if (status === 401 || status === 403) {
          await logOut();
          router.push("/login");
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosSecure.interceptors.request.eject(reqInterceptor);
      axiosSecure.interceptors.response.eject(resInterceptor);
    };
  }, [logOut, router]);

  return axiosSecure;
};

export default useAxiosSecure;
