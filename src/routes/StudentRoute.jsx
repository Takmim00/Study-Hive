"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import useRole from "../hook/useRole";

const getDashboardByRole = (role) => {
  if (role === "admin") return "/dashboard/adminDashboard";
  if (role === "tutor") return "/dashboard/tutorDashboard";
  if (role === "student") return "/dashboard/studentDashboard";
  return "/";
};

const StudentRoute = ({ children }) => {
  const [role, isLoading] = useRole();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && role && role !== "student") {
      router.replace(getDashboardByRole(role));
    }
  }, [isLoading, role, router]);

  if (isLoading || !role) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  if (role === "student") return children;
  return null;
};

export default StudentRoute;
