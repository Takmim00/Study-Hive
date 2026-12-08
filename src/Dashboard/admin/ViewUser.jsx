"use client";

import { useQuery } from "@tanstack/react-query";
import { Search, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import useAuth from "../../hook/useAuth";
import useAxiosSecure from "../../hook/useAxiosSecure";
import UserDataRow from "./UserDataRow";

const ViewUser = () => {
  const { user, loading } = useAuth();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(id);
  }, [search]);

  const {
    data: users = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["users", user?.email, debouncedSearch, filterRole],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axiosSecure.get(
        `/all-users/${encodeURIComponent(user.email)}?search=${encodeURIComponent(
          debouncedSearch
        )}&role=${filterRole !== "all" ? filterRole : ""}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  const filteredUsers =
    filterRole === "all"
      ? users
      : users.filter((u) => (u.role || "student") === filterRole);

  return (
    <div className="space-y-7 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl text-honey-500"
          >
            Role management
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            All Platform Users ({filteredUsers.length})
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Search members and update roles between Student, Tutor, and Admin.
          </p>
        </div>
      </div>

      {/* Search & Role Filter */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white border border-[#EAE2D8] rounded-[24px] p-4 shadow-soft">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-cream/80 border border-[#E6DFD5] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D89A3]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 bg-cream/90 p-1 rounded-full border border-[#EAE2D8]">
          {["all", "student", "tutor", "admin"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setFilterRole(r)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-all ${
                filterRole === r
                  ? "bg-royal-600 text-white shadow-sm"
                  : "text-[#5E6D8C] hover:text-[#0C173B]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft overflow-hidden">
        {isLoading ? (
          <div className="py-16 flex justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
          </div>
        ) : filteredUsers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#EFE9DF]">
              <thead className="bg-cream/80">
                <tr>
                  <th className="px-6 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                    User
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                    Role
                  </th>
                  <th className="px-6 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                    Status
                  </th>
                  <th className="px-6 py-3.5 text-right text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2ECE3] bg-white">
                {filteredUsers.map((userData) => (
                  <UserDataRow
                    key={userData._id}
                    userData={userData}
                    refetch={refetch}
                  />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-14 px-6 text-center">
            <Users className="w-10 h-10 text-[#9AA6BF] mx-auto mb-3" />
            <h3 className="font-display text-lg font-extrabold text-[#0C173B]">
              No users found
            </h3>
            <p className="text-sm text-[#5E6D8C] mt-1">
              Try clearing your search or switching role filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewUser;
