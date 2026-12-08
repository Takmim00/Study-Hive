"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ArrowRight, BadgeCheck, Star, Users } from "lucide-react";
import Link from "next/link";

const AllTutor = () => {
  const {
    data: users = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const { data } = await axios.get("/api/users");
      return Array.isArray(data) ? data : [];
    },
    retry: 1,
  });

  const tutors = users.filter((user) => user.role === "tutor").slice(0, 4);

  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p
              style={{ fontFamily: "var(--font-kaushan), var(--font-caveat), cursive" }}
              className="text-2xl sm:text-3xl text-honey-500 mb-1"
            >
              Verified Mentors
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-[#0C173B] leading-[1.1] tracking-[-0.025em]">
              Meet our dedicated tutors
            </h2>
            <p className="text-[15.5px] sm:text-[17px] text-[#3A4664] font-medium mt-2.5 max-w-xl leading-relaxed">
              Experienced subject specialists screened for clarity, patience,
              and proven student outcomes.
            </p>
          </div>
          <Link
            href="/tutor"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold transition-colors shrink-0 self-start sm:self-auto shadow-soft"
          >
            View All Tutors
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="rounded-3xl bg-white shadow-soft overflow-hidden"
              >
                <div className="aspect-[4/3.6] bg-royal-50 animate-pulse" />
                <div className="p-5 space-y-2.5">
                  <div className="h-4 w-2/3 bg-royal-50 rounded animate-pulse" />
                  <div className="h-3 w-1/2 bg-royal-50 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : isError || tutors.length === 0 ? (
          <div className="rounded-3xl bg-white shadow-soft p-10 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-royal-50 text-royal-600 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-ink mb-1">
              Explore our tutor directory
            </h3>
            <p className="text-sm text-ink-secondary mb-5">
              Connect with qualified educators across math, science, languages,
              and computer science.
            </p>
            <Link
              href="/tutor"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-royal-50 hover:bg-royal-100/60 text-royal-700 text-sm font-semibold transition-colors"
            >
              Browse Tutors
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutors.map((tutor) => (
              <Link
                href="/tutor"
                key={tutor._id}
                className="group rounded-3xl bg-white shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Clean Editorial Portrait Top */}
                <div className="relative aspect-[4/3.5] bg-icebg overflow-hidden">
                  <img
                    src={
                      tutor.photo ||
                      "https://api.dicebear.com/7.x/initials/svg?seed=" +
                        encodeURIComponent(tutor.name || "Tutor")
                    }
                    alt={tutor.name || "Tutor"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/40 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-royal-700 shadow-sm">
                    <BadgeCheck className="w-3.5 h-3.5 text-royal-600" />
                    Verified
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-honey-100 text-honey-600 text-[11px] font-semibold mb-2">
                      {tutor.education || "Subject Specialist"}
                    </span>
                    <h3 className="font-display text-[18px] font-extrabold text-[#0C173B] group-hover:text-royal-600 transition-colors truncate">
                      {tutor.name || "Verified Tutor"}
                    </h3>
                    <p className="text-[13px] text-[#6B7A99] mt-1 truncate">
                      {tutor.email}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-line/70 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold text-ink">
                      <Star className="w-3.5 h-3.5 text-honey-400 fill-current" />
                      4.9
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-royal-600 group-hover:gap-1.5 transition-all">
                      Sessions
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AllTutor;
