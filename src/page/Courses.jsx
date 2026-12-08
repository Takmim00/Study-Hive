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
  SlidersHorizontal,
  Tag,
  User2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Courses = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");

  const { data: tutors = [], isLoading } = useQuery({
    queryKey: ["tutors", search, sortBy, order],
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/tutor?search=${encodeURIComponent(search)}&sortBy=${sortBy}&order=${order}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  const approvedSessions = tutors.filter(
    (session) => session.status === "Approved"
  );

  const handleReadMore = (sessionId) => {
    router.push(`/sessionDetail/${sessionId}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <section className="relative bg-cream min-h-[calc(100vh-76px)] pt-10 pb-20 sm:pt-14 sm:pb-24 overflow-hidden">
      {/* Subtle Top Ambient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-royal-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-80 h-80 rounded-full bg-honey-100/60 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 animate-fade-up">
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl sm:text-3xl text-honey-500 mb-1.5"
          >
            Explore &amp; Learn
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#0C173B] leading-[1.08] tracking-[-0.025em]">
            Available{" "}
            <span className="text-royal-600 relative inline-block">
              Study Sessions
            </span>
          </h1>
          <p className="text-[15.5px] sm:text-[17px] text-[#3A4664] font-medium mt-3.5 leading-relaxed">
            Discover live, tutor-led study sessions across every subject — clear
            schedules, transparent fees, and instant materials.
          </p>
        </div>

        {/* Clean Floating Search & Sort Toolbar */}
        <div className="max-w-3xl mx-auto mb-12 animate-fade-up">
          <div className="rounded-2xl sm:rounded-full bg-[#FDFBF9] border border-[#E5DEC9] shadow-[0_12px_32px_-12px_rgba(12,23,59,0.08)] p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 pointer-events-none" />
              <input
                className="w-full h-11 pl-11 pr-4 rounded-full bg-transparent text-sm text-[#0C173B] placeholder:text-[#8C96AA] outline-none"
                type="text"
                name="search"
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                placeholder="Search courses by title or topic..."
                aria-label="Search courses"
              />
            </div>

            <div className="hidden sm:block w-px h-7 bg-[#E5DEC9]" />

            <div className="relative flex items-center sm:w-52">
              <SlidersHorizontal className="w-4 h-4 text-[#7D89A3] absolute left-3.5 pointer-events-none" />
              <select
                className="w-full h-11 pl-10 pr-4 rounded-full bg-[#F4F0E9]/70 sm:bg-transparent text-sm font-semibold text-[#0C173B] cursor-pointer outline-none"
                defaultValue=""
                onChange={(e) => {
                  const [field, orderValue] = e.target.value.split("-");
                  setSortBy(field);
                  setOrder(orderValue);
                }}
              >
                <option value="" disabled>
                  Sort by Price
                </option>
                <option value="registrationFee-asc">Price: Low to High</option>
                <option value="registrationFee-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="rounded-[28px] bg-white border border-[#E5EEFA] p-3.5 shadow-soft"
              >
                <div className="aspect-[16/10] rounded-[20px] bg-royal-100/40 animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-4 w-2/3 bg-royal-100/50 rounded-lg animate-pulse" />
                  <div className="h-3 w-full bg-royal-100/35 rounded-lg animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : approvedSessions.length === 0 ? (
          <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-16 px-6 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
              No courses matched your search
            </h3>
            <p className="text-sm text-[#475573] mt-2">
              Try clearing your search filter or check back soon for new tutor
              sessions.
            </p>
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold transition-colors"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {approvedSessions.map((session, idx) => {
              const now = new Date();
              const start = new Date(session.registrationStartDate);
              const end = new Date(session.registrationEndDate);
              const isOngoing = now >= start && now <= end;
              const fee = Number(session.registrationFee) || 0;
              const accentIsOrange = idx % 2 === 1;

              return (
                <article
                  key={session._id || idx}
                  onClick={() => handleReadMore(session._id)}
                  className="group cursor-pointer rounded-[28px] bg-white border border-[#EAE2D8] p-3.5 shadow-[0_14px_36px_-14px_rgba(12,23,59,0.08)] hover:shadow-[0_24px_50px_-14px_rgba(59,123,248,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  {/* Framed Thumbnail */}
                  <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-icebg">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={session.sessionImage || "/studyHive.png"}
                      alt={session.sessionTitle}
                      onError={(e) => {
                        e.target.src = "/studyHive.png";
                      }}
                    />
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-sm ${
                        isOngoing
                          ? "bg-royal-600/95 text-white"
                          : "bg-[#FAF5EB]/95 text-[#3A4664]"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isOngoing ? "Open" : "Closed"}
                    </span>

                    <span
                      className={`absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold backdrop-blur-md shadow-sm ${
                        fee === 0
                          ? "bg-[#FDF0DC]/95 text-[#B86A00]"
                          : "bg-white/95 text-[#0C173B]"
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      {fee > 0 ? `$${fee}` : "Free"}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="px-2.5 pt-4 pb-2 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-royal-50 text-royal-700 text-[11.5px] font-semibold">
                        <Calendar className="w-3 h-3" />
                        {formatDate(session.registrationStartDate)} –{" "}
                        {formatDate(session.registrationEndDate)}
                      </span>
                      {session.name && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDF0DC]/80 text-[#8F5300] text-[11.5px] font-semibold max-w-[140px] truncate">
                          <User2 className="w-3 h-3 shrink-0" />
                          <span className="truncate">{session.name}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-[20px] font-extrabold text-[#0C173B] group-hover:text-royal-600 transition-colors line-clamp-1 tracking-tight">
                      {session.sessionTitle}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`mt-2 mb-3 block w-10 h-[3px] rounded-full ${
                        accentIsOrange ? "bg-honey-500" : "bg-royal-600"
                      }`}
                    />

                    <p className="text-[13.5px] text-[#475573] line-clamp-2 leading-[1.6] flex-1">
                      {session.sessionDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-dashed border-[#E2DCD2] flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7A99]">
                        <Clock className="w-3.5 h-3.5 text-royal-500" />
                        {session.sessionDuration || "2"} hrs
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] border-royal-600 text-royal-600 group-hover:bg-royal-600 group-hover:text-white text-xs font-bold transition-all">
                        Details
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;
