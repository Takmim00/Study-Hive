"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const tabs = [
  { id: "all", label: "All Sessions" },
  { id: "open", label: "Open Now" },
  { id: "free", label: "Free Classes" },
  { id: "paid", label: "Workshops" },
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
    <section className="relative bg-icebg pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-ink leading-tight">
            Study Sessions,{" "}
            <span className="text-royal-600 relative inline-block">
              clearly organised
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute -top-2 -right-6 w-5 h-5 text-honey-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M12 3v4M18 6l-2.5 2.5M21 12h-4" />
              </svg>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary mt-3">
            From foundational concepts to exam preparation — every session,
            clearly structured.
          </p>
        </div>

        {/* Clean Floating Pill Tabs (NO box-in-box wrapper!) */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-royal-600 text-white shadow-soft"
                    : "bg-white/85 text-ink-secondary hover:bg-white hover:text-ink shadow-sm"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Direct Floating Cards Grid — NO outer box container! */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-3xl bg-white shadow-soft overflow-hidden"
              >
                <div className="aspect-[16/10] bg-royal-100/40 animate-pulse" />
                <div className="p-6 space-y-3">
                  <div className="h-4 w-3/4 bg-royal-100/50 rounded-lg animate-pulse" />
                  <div className="h-3 w-full bg-royal-100/35 rounded-lg animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : isError || filteredSessions.length === 0 ? (
          <div className="rounded-3xl bg-white shadow-soft py-12 px-6 text-center max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-royal-50 text-royal-600 flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-ink mb-1.5">
              No sessions in this filter right now
            </h3>
            <p className="text-sm text-ink-secondary mb-6">
              Explore the full course catalog to see all upcoming classes and
              open registrations.
            </p>
            <Link
              href="/course"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-semibold transition-colors shadow-soft"
            >
              View all courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSessions.map((session) => {
              const now = new Date();
              const start = new Date(session.registrationStartDate);
              const end = new Date(session.registrationEndDate);
              const isOngoing = now >= start && now <= end;
              const startLabel = start.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
              const endLabel = end.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });

              return (
                <article
                  key={session._id}
                  onClick={() => router.push(`/sessionDetail/${session._id}`)}
                  className="group cursor-pointer rounded-3xl bg-white shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-royal-50">
                    <img
                      src={session.sessionImage || "/studyHive.png"}
                      alt={session.sessionTitle}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md ${
                        isOngoing
                          ? "bg-royal-600/95 text-white"
                          : "bg-white/95 text-ink-secondary"
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {isOngoing ? "Open" : "Closed"}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted mb-2">
                      <Calendar className="w-3.5 h-3.5 text-royal-400" />
                      <span>
                        {startLabel} – {endLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-ink group-hover:text-royal-600 transition-colors line-clamp-1">
                      {session.sessionTitle}
                    </h3>

                    <p className="text-sm text-ink-secondary mt-2 line-clamp-2 leading-relaxed flex-1">
                      {session.sessionDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-royal-50 flex items-center justify-between">
                      <span className="font-display text-base font-bold text-ink">
                        {Number(session.registrationFee) > 0
                          ? `$${session.registrationFee}`
                          : "Free"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-royal-600 group-hover:gap-1.5 transition-all">
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Centered View All Button */}
        <div className="mt-10 text-center">
          <Link
            href="/course"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-royal-50 text-royal-700 text-sm font-semibold shadow-soft transition-colors"
          >
            View all sessions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Soft Bottom Guidance Strip */}
        <div className="mt-10 rounded-3xl bg-white shadow-soft px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-honey-100 text-honey-600 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-ink">
                Not sure which session is right for you?
              </p>
              <p className="text-xs sm:text-sm text-ink-secondary">
                Browse our full course directory or reach out to our team for
                personalized recommendations.
              </p>
            </div>
          </div>
          <Link
            href="/support"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-honey-400 hover:bg-honey-500 text-ink text-xs sm:text-sm font-semibold transition-colors shrink-0 shadow-soft"
          >
            <Sparkles className="w-4 h-4" />
            Get Free Guidance
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StudySessionCards;
