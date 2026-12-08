"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowRight,
  BadgeCheck,
  Mail,
  Search,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Tutor = () => {
  const [search, setSearch] = useState("");
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const { data } = await axios.get(`/api/users`);
      return Array.isArray(data) ? data : [];
    },
  });

  const tutors = users
    .filter((user) => user.role === "tutor")
    .filter((tutor) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        (tutor.name || "").toLowerCase().includes(q) ||
        (tutor.email || "").toLowerCase().includes(q) ||
        (tutor.education || "").toLowerCase().includes(q)
      );
    });

  return (
    <section className="relative bg-cream min-h-[calc(100vh-76px)] pt-10 pb-20 sm:pt-14 sm:pb-24 overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-96 h-96 rounded-full bg-honey-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -right-24 w-96 h-96 rounded-full bg-royal-100/50 blur-3xl"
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
            Verified Mentors
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#0C173B] leading-[1.08] tracking-[-0.025em]">
            Meet our dedicated{" "}
            <span className="text-royal-600">Tutors</span>
          </h1>
          <p className="text-[15.5px] sm:text-[17px] text-[#3A4664] font-medium mt-3.5 leading-relaxed">
            Every StudyHive mentor is screened for clarity, patience, and real
            subject mastery — ready to help you thrive.
          </p>
        </div>

        {/* Clean Search Bar */}
        <div className="max-w-xl mx-auto mb-12 animate-fade-up">
          <div className="relative rounded-full bg-[#FDFBF9] border border-[#E5DEC9] shadow-[0_12px_30px_-12px_rgba(12,23,59,0.08)] flex items-center px-5 h-13">
            <Search className="w-4 h-4 text-[#7D89A3] shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tutors by name or specialty..."
              className="w-full h-12 pl-3 bg-transparent text-sm text-[#0C173B] placeholder:text-[#8C96AA] outline-none"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft overflow-hidden"
              >
                <div className="aspect-[4/3.5] bg-royal-50 animate-pulse" />
                <div className="p-5 space-y-2.5">
                  <div className="h-4 w-2/3 bg-royal-50 rounded animate-pulse" />
                  <div className="h-3 w-1/2 bg-royal-50 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : tutors.length === 0 ? (
          <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
              No tutors found
            </h3>
            <p className="text-sm text-[#475573] mt-2">
              Try a different search keyword or explore our open study sessions.
            </p>
            <Link
              href="/course"
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold transition-colors"
            >
              Browse Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutors.map((tutor) => (
              <article
                key={tutor._id}
                className="group rounded-[28px] bg-white border border-[#EAE2D8] shadow-[0_14px_34px_-14px_rgba(12,23,59,0.08)] hover:shadow-[0_22px_48px_-14px_rgba(59,123,248,0.16)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Portrait */}
                <div className="relative aspect-[4/3.5] bg-icebg overflow-hidden">
                  <img
                    src={
                      tutor.photo ||
                      "https://api.dicebear.com/7.x/initials/svg?seed=" +
                        encodeURIComponent(tutor.name || "Tutor")
                    }
                    alt={tutor.name || "Tutor"}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src =
                        "https://api.dicebear.com/7.x/initials/svg?seed=" +
                        encodeURIComponent(tutor.name || "Tutor");
                    }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C173B]/45 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-royal-700 shadow-sm">
                    <BadgeCheck className="w-3.5 h-3.5 text-royal-600" />
                    Verified
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FDF0DC] text-[#B86A00] text-[11px] font-bold mb-2">
                      {tutor.education || "Subject Specialist"}
                    </span>
                    <h3 className="font-display text-[18px] font-extrabold text-[#0C173B] group-hover:text-royal-600 transition-colors truncate">
                      {tutor.name || "Verified Tutor"}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-[12.5px] text-[#6B7A99] mt-1 max-w-full truncate">
                      <Mail className="w-3.5 h-3.5 shrink-0 text-royal-500" />
                      <span className="truncate">{tutor.email}</span>
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-dashed border-[#E2DCD2] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-[#0C173B]">
                      <Star className="w-3.5 h-3.5 text-honey-500 fill-current" />
                      4.9
                    </span>
                    <Link
                      href="/course"
                      className="inline-flex items-center gap-1 font-bold text-royal-600 hover:text-royal-700 group-hover:gap-1.5 transition-all"
                    >
                      View Sessions
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Tutor;
