"use client";

import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";

const useRole = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();
  const {
    data: role,
    isLoading,
    isPending,
  } = useQuery({
    queryKey: ["role", user?.email],
    enabled: !loading && !!user?.email,
    staleTime: 0,
    queryFn: async () => {
      const { data } = await axiosSecure.get(
        `/users/role/${encodeURIComponent(user.email)}`,
        {
          params: { email: user.email },
        }
      );
      return data?.role || "student";
    },
  });

  const roleLoading = loading || (Boolean(user?.email) && (isLoading || isPending));
  return [role, roleLoading];
};

export default useRole;
