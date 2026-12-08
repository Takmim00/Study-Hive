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
    <section id="how-it-works" className="relative bg-cream pt-16 pb-16 sm:pt-20 sm:pb-20">
      {/* Subtle top wave transition from Ice Blue */}
      <div className="absolute -top-[2px] left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-10 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V20C1150 55 880 0 600 28C320 55 120 10 0 30V0Z"
            fill="#F0F7FE"
          />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
            Four ways we help you learn —
          </h2>
          <p className="font-script text-3xl sm:text-4xl text-honey-500 mt-1">
            ~ one consistent standard ~
          </p>
          <p className="text-sm sm:text-base text-ink-secondary mt-2">
            Choose the pace and format that fits your studies, backed by the
            same thoughtful mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-3xl bg-white shadow-soft p-6 text-center flex flex-col items-center justify-between hover:-translate-y-1 hover:shadow-card transition-all duration-300"
              >
                <div>
                  <div
                    className={`w-14 h-14 rounded-2xl ${step.tint} flex items-center justify-center mx-auto mb-5`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-base font-bold text-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <Link
                  href={step.href}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-royal-600 hover:text-royal-700 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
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
