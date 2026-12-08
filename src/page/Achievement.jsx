"use client";

import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const subjectOptions = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Computer Science",
  "English",
  "Exam Prep",
];

const roleOptions = ["Student", "Tutor", "Exam Prep", "Group Study"];

const perks = [
  "Free to create an account & browse sessions",
  "Verified subject tutors with student reviews",
  "Shared study materials & personal notes included",
];

const Achievement = () => {
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");
  const [selectedMode, setSelectedMode] = useState("Student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/register");
  };

  return (
    <section className="relative bg-gradient-to-b from-[#1545C0] via-[#0B2CB1] to-[#03195B] overflow-hidden">
      {/* Seamless Top Cream Wave Overlay — ZERO seam possible! */}
      <div className="relative z-20 w-full overflow-hidden leading-none pointer-events-none -mt-[1px]">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-20 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V52C1200 10 960 88 700 46C440 6 200 84 0 42V0Z"
            fill="#CBE9FD"
            fillOpacity="0.2"
          />
          <path
            d="M0 0H1440V36C1200 0 960 76 700 34C440 -8 200 72 0 30V0Z"
            fill="#FDFBF7"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative pt-10 pb-20 sm:pt-14 sm:pb-24">
        {/* Subtle decorative contour lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-15"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 120C280 20 620 240 980 120C1240 35 1380 130 1500 95"
            stroke="#CBE9FD"
            strokeWidth="1.5"
          />
          <path
            d="M-60 380C320 480 680 280 1040 390C1260 455 1400 360 1500 395"
            stroke="#CBE9FD"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Perks */}
            <div className="lg:col-span-5 text-white space-y-6">
              <p className="font-script text-2xl sm:text-3xl text-honey-400">
                Start your journey
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight">
                Let&apos;s find the right{" "}
                <span className="relative inline-block text-honey-400">
                  starting point
                </span>
              </h2>
              <p className="text-sm sm:text-base text-royal-100/85 leading-relaxed">
                Join StudyHive in under a minute and connect with live study
                sessions, structured notes, and supportive mentors.
              </p>

              <ul className="space-y-3 pt-2">
                {perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-3 text-sm text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-honey-400 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Sleek Floating White Quick-Start Card */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white shadow-2xl p-6 sm:p-9 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full h-11 px-4 rounded-xl bg-icebg/60 border border-royal-100/80 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-royal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full h-11 px-4 rounded-xl bg-icebg/60 border border-royal-100/80 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-royal-400"
                    />
                  </div>
                </div>

                {/* Subject Pills */}
                <div>
                  <label className="block text-xs font-bold text-ink mb-2">
                    Subject interest
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {subjectOptions.map((subject) => {
                      const active = selectedSubject === subject;
                      return (
                        <button
                          key={subject}
                          type="button"
                          onClick={() => setSelectedSubject(subject)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                            active
                              ? "bg-honey-400 text-ink shadow-soft"
                              : "bg-icebg text-ink-secondary hover:bg-royal-100/60"
                          }`}
                        >
                          {subject}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Role Pills */}
                <div>
                  <label className="block text-xs font-bold text-ink mb-2">
                    Joining as
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {roleOptions.map((option) => {
                      const active = selectedMode === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedMode(option)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                            active
                              ? "bg-honey-400 text-ink shadow-soft"
                              : "bg-icebg text-ink-secondary hover:bg-royal-100/60"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-soft"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Get Started with StudyHive
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievement;
