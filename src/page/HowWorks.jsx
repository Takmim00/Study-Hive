"use client";

import {
  ArrowRight,
  BookMarked,
  CalendarCheck2,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    title: "Create Your Profile",
    description:
      "Sign up in minutes as a student or tutor and personalize your learning dashboard.",
    href: "/register",
    icon: UserPlus,
    tint: "bg-honey-100 text-honey-600",
  },
  {
    title: "Join Live Sessions",
    description:
      "Browse approved study sessions, compare schedules, and reserve your seat easily.",
    href: "/course",
    icon: CalendarCheck2,
    tint: "bg-royal-50 text-royal-600",
  },
  {
    title: "Access Materials",
    description:
      "Download tutor-shared guides and manage your own personal study notes in one place.",
    href: "/course",
    icon: BookMarked,
    tint: "bg-honey-100 text-honey-600",
  },
  {
    title: "Track Your Growth",
    description:
      "Stay consistent with tutor feedback, reviews, and clear exam preparation milestones.",
    href: "/tutor",
    icon: TrendingUp,
    tint: "bg-royal-50 text-royal-600",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative bg-cream pb-16 sm:pb-20">
      {/* Sculpted Double-Layered Warm Sand & Cream Wave Transition from Ice Blue (#F0F7FE -> #F4E6D3 -> #FBF7F4) */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none -mt-[1px]">
        <svg
          viewBox="0 0 1440 175"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-24 sm:h-36 lg:h-44 block"
          preserveAspectRatio="none"
        >
          {/* Section 3 Ice-Blue Background Above the Wave */}
          <rect width="1440" height="175" fill="#F0F7FE" />

          {/* Back Layer: Rolling Warm Sand / Peach Ribbon (#F4E6D3) */}
          <path
            d="M0 112C95 72 195 72 295 104C385 132 455 124 535 72C625 14 735 12 845 64C955 116 1080 146 1215 116C1315 94 1385 64 1440 32V175H0V112Z"
            fill="#F4E6D3"
          />

          {/* Front Layer: Exact Section 4 Cream (#FBF7F4) Following the Same Rolling Contour */}
          <path
            d="M0 138C95 98 195 98 295 130C385 158 455 150 535 98C625 40 735 38 845 90C955 142 1080 172 1215 142C1315 120 1385 90 1440 58V175H0V138Z"
            fill="#FBF7F4"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-6 sm:pt-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-[#0C173B] leading-[1.1] tracking-[-0.025em]">
            Four ways we help you learn —
          </h2>
          <p
            style={{ fontFamily: "var(--font-kaushan), var(--font-caveat), cursive" }}
            className="text-2xl sm:text-3xl lg:text-[2.25rem] text-honey-500 mt-1.5"
          >
            one consistent standard
          </p>
          <p className="text-[15.5px] sm:text-[17px] text-[#3A4664] font-medium mt-3 leading-relaxed">
            Choose the pace and format that fits your studies, backed by the
            same thoughtful mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-[28px] bg-white border border-[#EFE9DF] shadow-soft p-7 text-center flex flex-col items-center justify-between hover:-translate-y-1 hover:shadow-card transition-all duration-300"
              >
                <div>
                  <div
                    className={`w-14 h-14 rounded-2xl ${step.tint} flex items-center justify-center mx-auto mb-5`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-[19px] font-extrabold text-[#0C173B] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[#475573] leading-[1.6]">
                    {step.description}
                  </p>
                </div>

                <Link
                  href={step.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-royal-600 hover:text-royal-700 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
