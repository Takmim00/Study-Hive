"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { OwlCharacterSvg } from "../../components/InteractiveOwlMascot";
import UserAvatar from "../../components/shared/UserAvatar";
import useAuth from "../../hook/useAuth";

const FALLBACK_SESSION_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const parseSessionDate = (session) => {
  const raw =
    session?.classStartDate ||
    session?.registrationEndDate ||
    session?.sessionDate ||
    session?.registrationStartDate;
  if (!raw) return null;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const ViewBooked = () => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["session", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/viewBooked?email=${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  const stats = useMemo(() => {
    const now = new Date();
    let upcoming = 0;
    let completed = 0;
    sessions.forEach((s) => {
      const dt = parseSessionDate(s);
      if (dt && dt < now) {
        completed += 1;
      } else {
        upcoming += 1;
      }
    });
    return { total: sessions.length, upcoming, completed };
  }, [sessions]);

  const displaySessions = useMemo(() => {
    const now = new Date();
    return sessions.filter((session) => {
      const dt = parseSessionDate(session);
      if (activeFilter === "upcoming" && dt && dt < now) return false;
      if (activeFilter === "completed" && (!dt || dt >= now)) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const title = (session.sessionTitle || "").toLowerCase();
        const desc = (session.sessionDescription || "").toLowerCase();
        const tutor = (session.tutorName || "").toLowerCase();
        return title.includes(q) || desc.includes(q) || tutor.includes(q);
      }
      return true;
    });
  }, [sessions, searchTerm, activeFilter]);

  const handleReadMore = (id) => {
    router.push(`/dashboard/viewBooked/viewBookedDetails/${id}`);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[360px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading your booked study passes...
        </p>
      </div>
    );
  }

  const firstName = user?.displayName?.trim().split(/\s+/)[0] || "Learner";

  return (
    <div className="space-y-8 pb-10">
      {/* Unique Study Pass Header Banner */}
      <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#0842B4] via-[#063192] to-[#0C173B] text-white p-6 sm:p-8 shadow-card">
        {/* Decorative ambient glow */}
        <div className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-honey-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 w-48 h-48 rounded-full bg-royal-500/25 blur-3xl" />

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FDE68A] text-xs font-bold tracking-wide">
              <Ticket className="w-3.5 h-3.5" />
              Personal Study Passes
            </span>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              {firstName}&apos;s Booked Sessions
            </h1>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Every session you enroll in gets its own study pass. Open any pass
              to review class schedules, access materials, or leave a review.
            </p>
          </div>

          <div className="flex items-center gap-4 self-end md:self-center">
            <div className="hidden sm:block animate-float-slow">
              <OwlCharacterSvg className="w-20 h-20 drop-shadow-lg" />
            </div>
            <Link
              href="/course"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-honey-500 hover:bg-honey-600 text-[#0C173B] font-extrabold text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              Browse More
            </Link>
          </div>
        </div>

        {/* Stat Strip inside Banner */}
        <div className="relative mt-6 pt-6 border-t border-white/15 grid grid-cols-3 gap-3 sm:gap-5">
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-white/65 font-bold">
              Total Passes
            </p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-white/65 font-bold">
              Active / Upcoming
            </p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FDE68A] mt-0.5">
              {stats.upcoming}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-white/65 font-bold">
              Completed
            </p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-300 mt-0.5">
              {stats.completed}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white border border-[#EAE2D8] rounded-[24px] p-4 shadow-soft">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, topic, or tutor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-10 py-2.5 rounded-full bg-cream/80 border border-[#E6DFD5] text-sm text-[#0C173B] placeholder:text-[#8492AD] focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-500 transition-all"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#7D89A3] hover:text-[#0C173B] hover:bg-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 bg-cream/90 p-1 rounded-full border border-[#EAE2D8] self-start sm:self-auto">
          {[
            { id: "all", label: `All (${stats.total})` },
            { id: "upcoming", label: `Active (${stats.upcoming})` },
            { id: "completed", label: `Past (${stats.completed})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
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

      {/* Booked Session Ticket Cards */}
      {displaySessions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {displaySessions.map((session, i) => {
            const dt = parseSessionDate(session);
            const isPast = dt && dt < new Date();
            const feeNum = Number(session.registrationFee || 0);

            return (
              <article
                key={session._id || i}
                className="group relative flex flex-col bg-white rounded-[28px] border border-[#EAE2D8] shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden bg-icebg">
                  <img
                    src={session.sessionImage || FALLBACK_SESSION_IMAGE}
                    alt={session.sessionTitle || "Booked Session"}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_SESSION_IMAGE;
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C173B]/75 via-[#0C173B]/15 to-transparent" />

                  {/* Top Left Status Pill */}
                  <div className="absolute top-3.5 left-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold backdrop-blur-md shadow-sm ${
                        isPast
                          ? "bg-emerald-500/90 text-white"
                          : "bg-white/95 text-[#0C173B]"
                      }`}
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          isPast ? "text-white" : "text-emerald-500"
                        }`}
                      />
                      {isPast ? "Completed" : "Enrolled Pass"}
                    </span>
                  </div>

                  {/* Top Right Fee Badge */}
                  <div className="absolute top-3.5 right-3.5">
                    <span className="px-3 py-1 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs font-extrabold shadow-sm">
                      {feeNum > 0 ? `$${feeNum}` : "Free"}
                    </span>
                  </div>

                  {/* Bottom Date Overlay */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white/95 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-honey-400" />
                      {dt
                        ? dt.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "Flexible Schedule"}
                    </span>
                    {session.sessionDuration && (
                      <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
                        <Clock className="w-3 h-3" />
                        {session.sessionDuration}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="font-display text-lg font-extrabold text-[#0C173B] leading-snug line-clamp-2 group-hover:text-royal-600 transition-colors">
                    {session.sessionTitle || "Study Session"}
                  </h2>
                  <p className="mt-2 text-sm text-[#5E6D8C] leading-relaxed line-clamp-2">
                    {session.sessionDescription ||
                      "Interactive collaborative study session with guided materials and tutor Q&A."}
                  </p>
                </div>

                {/* Perforated Ticket Divider with Side Notches */}
                <div className="relative flex items-center px-5">
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full bg-cream border border-[#EAE2D8] -ml-7.5 shrink-0"
                  />
                  <div className="flex-1 border-t-2 border-dashed border-[#E6DFD5] mx-2" />
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full bg-cream border border-[#EAE2D8] -mr-7.5 shrink-0"
                  />
                </div>

                {/* Ticket Footer: Tutor + CTA */}
                <div className="px-5 py-4 flex items-center justify-between gap-3 bg-[#FDFBF9]/70">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <UserAvatar
                      src={session.tutorImage}
                      name={session.tutorName || "Tutor"}
                      email={session.tutorEmail}
                      sizeClass="w-8 h-8"
                      textClass="text-xs"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider font-bold text-[#8492AD]">
                        Mentor
                      </p>
                      <p className="text-xs font-bold text-[#0C173B] truncate">
                        {session.tutorName || "StudyHive Tutor"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleReadMore(session._id)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold shadow-soft transition-all group-hover:shadow-md"
                  >
                    Open Pass
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-[30px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-cream border border-[#EAE2D8] flex items-center justify-center mb-4">
            <OwlCharacterSvg className="w-20 h-20" />
          </div>
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            {searchTerm || activeFilter !== "all"
              ? "No matching study passes"
              : "No booked sessions yet"}
          </h3>
          <p className="mt-2 text-sm text-[#5E6D8C] max-w-md leading-relaxed">
            {searchTerm
              ? `We couldn't find any booked session matching "${searchTerm}". Try another keyword.`
              : activeFilter !== "all"
              ? `You don't have any ${activeFilter} sessions right now.`
              : "Explore our live tutor-led study sessions and book your first pass to start learning together."}
          </p>
          {searchTerm || activeFilter !== "all" ? (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveFilter("all");
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft transition-colors"
            >
              Reset Filters
            </button>
          ) : (
            <Link
              href="/course"
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Explore Study Sessions
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default ViewBooked;
