"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Sparkles,
  Tag,
  User2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import RiveOwlMascot from "../components/RiveOwlMascot";

const tabs = [
  { id: "all", label: "All Sessions", sub: "Full catalog", icon: Layers },
  { id: "open", label: "Open Now", sub: "Enrolling", icon: Clock },
  { id: "free", label: "Free Classes", sub: "$0 entry", icon: Sparkles },
  { id: "paid", label: "Workshops", sub: "Deep dives", icon: GraduationCap },
];

const StudySessionCards = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");

  const {
    data: sessions = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const { data } = await axios.get("/api/tutors/limit");
      return Array.isArray(data) ? data : [];
    },
    retry: 1,
  });

  const approvedSessions = sessions.filter(
    (session) => session.status === "Approved"
  );

  const filteredSessions = approvedSessions.filter((session) => {
    const now = new Date();
    const start = new Date(session.registrationStartDate);
    const end = new Date(session.registrationEndDate);
    const isOngoing = now >= start && now <= end;
    const fee = Number(session.registrationFee) || 0;

    if (activeTab === "open") return isOngoing;
    if (activeTab === "free") return fee === 0;
    if (activeTab === "paid") return fee > 0;
    return true;
  });

  return (
    <section className="relative bg-icebg pt-12 pb-20 sm:pt-16 sm:pb-24 overflow-hidden">
      {/* Subtle Dribbble-Style Background Doodles: Left Dot Grid & Right Chemistry Flask */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 150"
        fill="none"
        className="pointer-events-none hidden lg:block absolute top-14 left-10 xl:left-20 w-28 h-36 text-[#BDD3F4]"
      >
        {[0, 1, 2, 3, 4, 5].map((col) =>
          [0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
            <circle
              key={`${col}-${row}`}
              cx={10 + col * 18}
              cy={10 + row * 18}
              r="3"
              fill="currentColor"
              fillOpacity="0.65"
            />
          ))
        )}
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        fill="none"
        className="pointer-events-none hidden lg:block absolute top-28 right-10 xl:right-20 w-28 h-32 text-[#B8CEF2]"
      >
        <path
          d="M52 38L66 43M55 40L44 74L26 104C22 111 26 120 34 122L68 131C76 133 84 127 84 119L81 84L63 42"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="76" cy="24" r="5" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="88" cy="30" r="7" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="86" cy="52" r="3.5" stroke="currentColor" strokeWidth="2.2" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered 2-Line Bold Dribbble-Style Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#0C173B] leading-[1.08] tracking-[-0.025em]">
            <span className="block">Study Sessions,</span>
            <span className="text-royal-600 relative inline-block mt-0.5">
              clearly organised
              {/* 3-Ray Bold Amber Sparkle */}
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 -right-8 w-7 h-7 text-honey-500"
                viewBox="0 0 28 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              >
                <path d="M8 5l-1 5" />
                <path d="M17 7l-4.5 4" />
                <path d="M22 15l-5 1" />
              </svg>
            </span>
          </h2>
          <p className="text-[15.5px] sm:text-[17.5px] text-[#3A4664] font-medium mt-4 max-w-lg mx-auto leading-relaxed">
            From foundational concepts to exam preparation — every session,
            clearly structured.
          </p>
        </div>

        {/* Playful Icon Filter Tabs matching Dribbble's Tab Aesthetic */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-11">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-left transition-all duration-200 ${
                  isActive
                    ? "bg-royal-600 text-white shadow-[0_12px_26px_-8px_rgba(2,44,224,0.45)] -translate-y-0.5"
                    : "bg-[#FDFBF9] text-[#0C173B] hover:bg-white border border-[#E2ECFA] shadow-[0_4px_14px_-4px_rgba(12,23,59,0.05)]"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-[#EEF4FF] text-royal-600"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13.5px] sm:text-sm font-bold">
                    {tab.label}
                  </span>
                  <span
                    className={`block text-[11px] font-medium ${
                      isActive ? "text-white/80" : "text-[#6B7A99]"
                    }`}
                  >
                    {tab.sub}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Elevated StudyHive Session Cards Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-[28px] bg-[#FDFBF9] border border-[#E3ECF9] p-3.5 shadow-soft"
              >
                <div className="aspect-[16/10] rounded-[20px] bg-royal-100/40 animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-4 w-3/4 bg-royal-100/50 rounded-lg animate-pulse" />
                  <div className="h-3 w-full bg-royal-100/35 rounded-lg animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : isError || filteredSessions.length === 0 ? (
          <div className="rounded-[28px] bg-[#FDFBF9] border border-[#E3ECF9] shadow-soft py-14 px-6 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#0C173B] mb-2">
              No sessions in this filter right now
            </h3>
            <p className="text-sm text-[#3A4664] mb-6 leading-relaxed">
              Explore the full course catalog to see all upcoming classes and
              open registrations.
            </p>
            <Link
              href="/course"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-semibold transition-colors shadow-soft"
            >
              View all courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredSessions.map((session, idx) => {
              const now = new Date();
              const start = new Date(session.registrationStartDate);
              const end = new Date(session.registrationEndDate);
              const isOngoing = now >= start && now <= end;
              const fee = Number(session.registrationFee) || 0;
              const startLabel = start.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
              const endLabel = end.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
              const accentIsOrange = idx % 2 === 1;

              return (
                <article
                  key={session._id}
                  onClick={() => router.push(`/sessionDetail/${session._id}`)}
                  className="group cursor-pointer rounded-[28px] bg-[#FDFBF9] border border-[#E2ECF9] p-3.5 shadow-[0_14px_36px_-14px_rgba(12,23,59,0.09)] hover:shadow-[0_24px_50px_-14px_rgba(2,44,224,0.16)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  {/* Framed Rounded Image Container */}
                  <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-[#EEF4FF]">
                    <img
                      src={session.sessionImage || "/studyHive.png"}
                      alt={session.sessionTitle}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Top-Left Status Badge */}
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

                    {/* Top-Right Price / Free Pill */}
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

                  {/* Card Body */}
                  <div className="px-2.5 pt-4 pb-2 flex-1 flex flex-col">
                    {/* Metadata Chips Row */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EEF4FF] text-royal-600 text-[11.5px] font-semibold">
                        <Calendar className="w-3 h-3" />
                        {startLabel} – {endLabel}
                      </span>
                      {session.tutorName && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDF0DC]/80 text-[#8F5300] text-[11.5px] font-semibold max-w-[140px] truncate">
                          <User2 className="w-3 h-3 shrink-0" />
                          <span className="truncate">{session.tutorName}</span>
                        </span>
                      )}
                    </div>

                    {/* Title + Dribbble Signature Accent Bar */}
                    <h3 className="font-display text-[20px] font-extrabold text-[#0C173B] group-hover:text-royal-600 transition-colors line-clamp-1 tracking-tight">
                      {session.sessionTitle}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`mt-2 mb-3 block w-10 h-[3px] rounded-full ${
                        accentIsOrange ? "bg-honey-500" : "bg-royal-600"
                      }`}
                    />

                    {/* Description */}
                    <p className="text-[13.5px] text-[#475573] line-clamp-2 leading-[1.6] flex-1">
                      {session.sessionDescription}
                    </p>

                    {/* Dashed Divider Footer + Outlined Pill Action */}
                    <div className="mt-5 pt-4 border-t border-dashed border-[#D8E4F5] flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#6B7A99]">
                        {session.sessionDuration
                          ? `Duration: ${session.sessionDuration}`
                          : "Live Interactive Class"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] border-royal-600 text-royal-600 group-hover:bg-royal-600 group-hover:text-white text-xs font-bold transition-all">
                        Read More
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Centered Outlined Pill Button matching Dribbble's "View all subjects ->" */}
        <div className="mt-11 text-center">
          <Link
            href="/course"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FDFBF9] hover:bg-royal-600 border-[1.5px] border-royal-600 text-royal-600 hover:text-white text-[15px] font-bold shadow-[0_6px_18px_-6px_rgba(2,44,224,0.18)] transition-all"
          >
            View all sessions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Dribbble-Style Bottom Guidance Strip with Pop-Out StudyHive Owl Mascot */}
        <div className="relative mt-16 sm:mt-20 max-w-6xl mx-auto">
          <div className="relative rounded-[32px] bg-[#FDFBF9] border border-[#E5EEFA] shadow-[0_20px_50px_-16px_rgba(12,23,59,0.11)] px-6 sm:px-10 py-7 sm:py-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:pr-56">
            {/* Left: Colorful Calendar + Clock Icon & Copy */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-5">
              {/* Custom Dribbble-Style Calendar + Clock Illustration */}
              <div className="shrink-0">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 72 72"
                  fill="none"
                  className="w-16 h-16 drop-shadow-[0_8px_14px_rgba(12,23,59,0.1)]"
                >
                  {/* Calendar Body */}
                  <rect
                    x="8"
                    y="14"
                    width="46"
                    height="44"
                    rx="9"
                    fill="#FFFFFF"
                    stroke="#DCE6F5"
                    strokeWidth="2"
                  />
                  {/* Orange Header */}
                  <path
                    d="M8 23C8 18.0294 12.0294 14 17 14H45C49.9706 14 54 18.0294 54 23V27H8V23Z"
                    fill="#F79806"
                  />
                  {/* Binder Rings */}
                  <rect x="18" y="8" width="5" height="11" rx="2.5" fill="#CBD5E1" />
                  <rect x="39" y="8" width="5" height="11" rx="2.5" fill="#CBD5E1" />
                  {/* Blue Date Grid Dots */}
                  <rect x="15" y="33" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="24" y="33" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="33" y="33" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="42" y="33" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="15" y="42" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="24" y="42" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="33" y="42" width="5" height="5" rx="1.2" fill="#0C2D8A" />
                  <rect x="15" y="50" width="5" height="4" rx="1.2" fill="#0C2D8A" />
                  <rect x="24" y="50" width="5" height="4" rx="1.2" fill="#0C2D8A" />
                  {/* Overlapping Blue Clock Badge */}
                  <circle cx="51" cy="51" r="14" fill="#1E74FD" />
                  <circle cx="51" cy="51" r="10.5" fill="#E8F3FF" />
                  <path
                    d="M51 45V51.5L55.5 53.5"
                    stroke="#0C2D8A"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="max-w-xs">
                <p className="font-display text-xl sm:text-[22px] font-extrabold text-[#0C173B] leading-snug">
                  Not sure which session is right for you?
                </p>
                <p className="text-sm sm:text-[15px] text-[#52607D] mt-1.5 leading-relaxed">
                  Get free guidance from our team and we&apos;ll help you pick.
                </p>
              </div>
            </div>

            {/* Middle-Right: Warm Orange Pill CTA + Tiny Decorative Cross */}
            <div className="flex items-center gap-4 shrink-0">
              <Link
                href="/support"
                className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-4 rounded-full bg-[#F79806] hover:bg-[#E08700] text-white text-[15px] font-bold transition-all shadow-[0_12px_26px_-8px_rgba(247,152,6,0.55)]"
              >
                Get Free Guidance
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <svg
                aria-hidden="true"
                viewBox="0 0 18 18"
                fill="none"
                className="hidden lg:block w-4 h-4 text-honey-500/80"
              >
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Right Pop-Out Rive-Style StudyHive Owl Mascot Holding Mini Chalkboard Sign */}
            <div className="hidden lg:flex flex-col items-center absolute -top-12 -bottom-6 right-5 w-44 select-none">
              {/* Soft ground oval shadow under mascot */}
              <div
                aria-hidden="true"
                className="absolute bottom-1 w-36 h-6 rounded-full bg-[#EFE5D8]/80 blur-[2px] pointer-events-none"
              />
              {/* Rive-Style Rigged Owl Mascot */}
              <div className="relative z-10">
                <RiveOwlMascot
                  variant="teacher"
                  className="w-40 h-auto drop-shadow-[0_10px_18px_rgba(12,23,59,0.16)]"
                />
              </div>
              {/* Mini Wooden-Framed Chalkboard Sign held in front of belly */}
              <div className="relative z-20 -mt-[56px] w-[124px] rounded-[7px] bg-gradient-to-b from-[#D68C3B] to-[#A65E1B] p-[3.5px] shadow-[0_8px_16px_rgba(12,23,59,0.22)] pointer-events-none">
                <div className="rounded-[4px] bg-[#1C2430] px-2 py-2.5 text-center">
                  <p className="font-script text-[16px] font-semibold text-white leading-[1.15]">
                    Every student is different
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudySessionCards;
