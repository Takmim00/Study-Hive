"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Calendar,
  Clock,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hook/useAuth";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const ViewSession = () => {
  const { user, loading } = useAuth();
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: sessions = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["tutor", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/veiwSession/${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  const handleRequestApproval = async (sessionId) => {
    try {
      const { data } = await axios.put(`/api/tutors/${sessionId}`, {
        status: "Pending",
      });
      if (data.modifiedCount > 0) {
        toast.success("Re-approval request submitted!");
        refetch();
      } else {
        toast.info("Session is already pending review.");
      }
    } catch {
      toast.error("Failed to submit approval request.");
    }
  };

  const statusCounts = useMemo(
    () => ({
      all: sessions.length,
      approved: sessions.filter((s) => s.status === "Approved").length,
      pending: sessions.filter((s) => s.status === "Pending").length,
      rejected: sessions.filter((s) => s.status === "Rejected").length,
    }),
    [sessions]
  );

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchStatus =
        activeFilter === "all" ||
        (s.status || "").toLowerCase() === activeFilter;
      const matchSearch = (s.sessionTitle || "")
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [sessions, activeFilter, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading your study sessions...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">
      <div>
        <p
          style={{
            fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
          }}
          className="text-2xl text-honey-500"
        >
          Teaching schedule
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
          My Study Sessions
        </h1>
        <p className="text-sm text-[#5E6D8C] mt-1">
          Track approval status, schedules, and resubmit rejected sessions.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white border border-[#EAE2D8] rounded-[24px] p-4 shadow-soft">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your sessions..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-cream/80 border border-[#E6DFD5] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D89A3]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 bg-cream/90 p-1 rounded-full border border-[#EAE2D8]">
          {[
            { id: "all", label: `All (${statusCounts.all})` },
            { id: "approved", label: `Approved (${statusCounts.approved})` },
            { id: "pending", label: `Pending (${statusCounts.pending})` },
            { id: "rejected", label: `Rejected (${statusCounts.rejected})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeFilter === tab.id
                  ? "bg-royal-600 text-white shadow-sm"
                  : "text-[#5E6D8C] hover:text-[#0C173B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions Grid */}
      {filteredSessions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSessions.map((session) => (
            <article
              key={session._id}
              className="group rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-icebg overflow-hidden">
                <img
                  src={session.sessionImage || FALLBACK_IMG}
                  alt={session.sessionTitle}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                    session.status === "Approved"
                      ? "bg-emerald-500 text-white"
                      : session.status === "Pending"
                      ? "bg-honey-500 text-[#0C173B]"
                      : "bg-red-500 text-white"
                  }`}
                >
                  {session.status}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-1">
                    {session.sessionTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5E6D8C] line-clamp-2">
                    {session.sessionDescription}
                  </p>
                  <div className="mt-3 space-y-1 text-xs text-[#6B7A99]">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-royal-600" />
                      {session.registrationStartDate} –{" "}
                      {session.registrationEndDate}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-honey-500" />
                      {session.classStartTime} – {session.classEndTime} (
                      {session.sessionDuration}h)
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-dashed border-[#E6DFD5] flex items-center justify-between">
                  <span className="font-display text-base font-extrabold text-royal-600">
                    {Number(session.registrationFee) > 0
                      ? `$${session.registrationFee}`
                      : "Free"}
                  </span>
                  {session.status === "Rejected" && (
                    <button
                      type="button"
                      onClick={() => handleRequestApproval(session._id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Request Again
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            No study sessions found
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-1.5">
            Create your first study session from the sidebar to get started.
          </p>
        </div>
      )}
    </div>
  );
};

export default ViewSession;
