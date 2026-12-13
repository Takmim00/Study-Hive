"use client";

import {
  CalendarCheck,
  Check,
  GraduationCap,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import RiveOwlMascot from "../components/RiveOwlMascot";

const subjectOptions = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Computer Science",
  "English",
  "Exam Prep",
];

const formatOptions = ["Student", "Tutor", "Group Study", "1-on-1 Mentoring"];

const Achievement = () => {
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");
  const [selectedMode, setSelectedMode] = useState("Student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState("");
  const [ctaHovered, setCtaHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/register");
  };

  return (
    <section className="relative bg-gradient-to-b from-[#0842B4] via-[#063192] to-[#031F6B] overflow-hidden">
      {/* Sculpted Top Wave Transition from Cream (#FBF7F4 -> Warm Sand -> Bright Blue Crest -> Deep Blue, ZERO seam!) */}
      <div className="relative z-20 w-full overflow-hidden leading-none pointer-events-none -mt-[1px]">
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 lg:h-32 block"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ctaTopBlueCrest" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3574E6" stopOpacity="0.85" />
              <stop offset="40%" stopColor="#3B7DF0" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#2664D8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#1B55C8" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Bright Blue Swell Ribbon ONLY (transparent beneath) */}
          <path
            d="M0 58C75 18 160 20 245 68C325 114 415 102 520 68C610 38 705 64 815 98C935 134 1055 118 1175 82C1285 48 1370 52 1440 72V108C1365 86 1275 82 1165 110C1045 140 930 146 810 114C700 84 605 66 512 98C410 132 320 140 238 92C155 44 70 44 0 84V58Z"
            fill="url(#ctaTopBlueCrest)"
          />
          {/* Warm Sand Ribbon */}
          <path
            d="M0 0H1440V58C1355 36 1260 40 1150 76C1025 118 905 134 785 98C665 62 565 24 455 52C365 76 315 106 245 80C165 52 90 8 0 50V0Z"
            fill="#F0DFCB"
          />
          {/* Exact Section Above Cream (#FBF7F4) */}
          <path
            d="M0 0H1440V46C1355 24 1260 28 1150 64C1025 106 905 128 785 92C665 56 565 40 455 68C370 90 315 98 245 72C165 44 90 2 0 42V0Z"
            fill="#FBF7F4"
          />
        </svg>
      </div>

      {/* Subtle Dribbble Underwater Coral & Bubble Motifs on Left & Right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 760"
        fill="none"
        className="pointer-events-none absolute left-0 top-20 bottom-12 h-[calc(100%-8rem)] w-44 sm:w-56 lg:w-64"
        preserveAspectRatio="xMinYMax meet"
      >
        <g fill="#4E8EFF" fillOpacity="0.16">
          <path d="M18 760C16 680 -4 615 10 545C16 512 -2 485 8 460C16 440 34 462 32 494C40 456 58 424 72 436C84 448 62 496 54 528C72 504 96 478 106 494C116 510 86 550 70 582C90 566 116 556 122 574C126 592 90 622 76 660C94 652 116 654 114 672C112 690 82 706 78 760H18Z" />
          <path d="M112 760C112 706 98 662 110 618C116 594 134 606 128 636C142 614 160 610 166 626C170 642 146 670 138 698C154 684 174 688 172 704C170 720 144 732 142 760H112Z" />
        </g>
        <g stroke="#93C5FD" strokeOpacity="0.26" strokeWidth="1.6">
          <circle cx="90" cy="110" r="10" />
          <circle cx="112" cy="142" r="4.5" />
          <circle cx="136" cy="285" r="7" />
        </g>
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 260 760"
        fill="none"
        className="pointer-events-none absolute right-0 top-20 bottom-12 h-[calc(100%-8rem)] w-44 sm:w-56 lg:w-64"
        preserveAspectRatio="xMaxYMax meet"
      >
        <g fill="#4E8EFF" fillOpacity="0.16">
          <path d="M242 760C244 680 264 615 250 545C244 512 262 485 252 460C244 440 226 462 228 494C220 456 202 424 188 436C176 448 198 496 206 528C188 504 164 478 154 494C144 510 174 550 190 582C170 566 144 556 138 574C134 592 170 622 184 660C166 652 144 654 146 672C148 690 178 706 182 760H242Z" />
          <path d="M148 760C148 706 162 662 150 618C144 594 126 606 132 636C118 614 100 610 94 626C90 642 114 670 122 698C106 684 86 688 88 704C90 720 116 732 118 760H148Z" />
        </g>
        <g stroke="#93C5FD" strokeOpacity="0.26" strokeWidth="1.6">
          <circle cx="170" cy="150" r="8" />
          <circle cx="148" cy="184" r="3.5" />
          <circle cx="132" cy="310" r="6" />
        </g>
      </svg>

      {/* Centered Content Matching Dribbble's Final CTA Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-14 sm:pt-8 sm:pb-20">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p
            style={{ fontFamily: "var(--font-kaushan), var(--font-caveat), cursive" }}
            className="text-2xl sm:text-3xl lg:text-[2.35rem] text-[#FFC93C] leading-none mb-2.5"
          >
            Start your journey
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.08] tracking-[-0.025em]">
            <span className="block">Let&apos;s find the right</span>
            <span className="relative inline-block mt-1">
              starting point
              {/* 3-Ray Bold Amber Sparkle */}
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute -top-1 -right-9 w-8 h-8 text-honey-500"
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
          <p className="text-[15.5px] sm:text-[17px] text-[#DCE9FF] mt-4 leading-relaxed max-w-xl mx-auto">
            Join StudyHive in under a minute and we&apos;ll match you with the
            right sessions and tutors — no pressure, just clear guidance.
          </p>
        </div>

        {/* Centered Warm-Cream Floating Form Card + Pop-Out StudyHive Owl Mascot */}
        <div className="relative max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="relative rounded-[32px] bg-[#FAF7F2] shadow-[0_28px_64px_-16px_rgba(1,12,48,0.55)] p-6 sm:p-10 md:p-11 space-y-6"
          >
            {/* Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-[#0C173B] mb-2">
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-[#0C173B] mb-2">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Phone & Study Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-[#0C173B] mb-2">
                  Phone (optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-[#0C173B] mb-2">
                  Study level
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-colors"
                  >
                    <option value="">Select study level</option>
                    <option value="school">High School / GCSE</option>
                    <option value="college">College / A-Level</option>
                    <option value="university">University / Undergrad</option>
                    <option value="exam">Competitive Exam Prep</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Subject Interest Pills */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-[#0C173B] mb-2.5">
                Subject interest
              </label>
              <div className="flex flex-wrap gap-2.5">
                {subjectOptions.map((subject) => {
                  const active = selectedSubject === subject;
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => setSelectedSubject(subject)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                        active
                          ? "bg-gradient-to-b from-[#FFCA3A] to-[#F7A308] text-[#0C173B] shadow-[0_6px_16px_-4px_rgba(247,152,6,0.45)]"
                          : "bg-white border border-[#E2DCD2] text-[#2B3755] hover:border-royal-400"
                      }`}
                    >
                      <span>{subject}</span>
                      {active && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Format / Joining As Pills */}
            <div className="md:pr-28">
              <label className="block text-xs sm:text-[13px] font-bold text-[#0C173B] mb-2.5">
                Preferred format
              </label>
              <div className="flex flex-wrap gap-2.5">
                {formatOptions.map((option) => {
                  const active = selectedMode === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedMode(option)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                        active
                          ? "bg-gradient-to-b from-[#FFCA3A] to-[#F7A308] text-[#0C173B] shadow-[0_6px_16px_-4px_rgba(247,152,6,0.45)]"
                          : "bg-white border border-[#E2DCD2] text-[#2B3755] hover:border-royal-400"
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button (leaving clean room for mascot on bottom-right on desktop) */}
            <div className="pt-1 md:pr-32">
              <button
                type="submit"
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                className="w-full h-[54px] rounded-full bg-royal-600 hover:bg-royal-700 text-white text-[15.5px] font-bold transition-all inline-flex items-center justify-center gap-2.5 shadow-[0_14px_30px_-8px_rgba(2,44,224,0.5)]"
              >
                <CalendarCheck className="w-5 h-5" />
                Get Started with StudyHive
              </button>
            </div>
          </form>

          {/* Full-Visibility Celebration StudyHive Owl Mascot */}
          <div className="mt-10 md:mt-0 flex justify-center md:block md:absolute md:-bottom-3 md:-right-4 lg:-right-8 w-full md:w-44 lg:w-48 select-none z-30">
            <RiveOwlMascot
              variant="celebrate"
              excited={ctaHovered}
              showIdleBubble
              className="w-40 md:w-full h-auto drop-shadow-[0_18px_28px_rgba(1,12,48,0.45)]"
            />
          </div>
        </div>
      </div>

      {/* Sculpted Smooth Ocean-Floor Wave Transition into Dark Midnight Navy Footer (#041046) */}
      <div className="relative z-10 w-full overflow-hidden leading-none pointer-events-none -mb-[1px]">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 lg:h-28 block"
          preserveAspectRatio="none"
        >
          {/* Soft Mid-Navy Back Swell */}
          <path
            d="M0 14C240 62 490 92 720 92C950 92 1200 62 1440 14V120H0V14Z"
            fill="#071B63"
            fillOpacity="0.6"
          />
          {/* Deep Midnight Navy Foreground (#041046) Matching Footer Exactly */}
          <path
            d="M0 32C260 82 510 108 720 108C930 108 1180 82 1440 32V120H0V32Z"
            fill="#041046"
          />
        </svg>
      </div>
    </section>
  );
};

export default Achievement;
