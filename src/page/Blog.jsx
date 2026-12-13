"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import RiveOwlMascot from "../components/RiveOwlMascot";

const OpenBookMedallion = () => (
  <div className="relative flex items-center justify-center">
    <svg viewBox="0 0 100 100" fill="none" className="w-[116px] h-[116px] sm:w-[128px] sm:h-[128px] drop-shadow-[0_14px_28px_rgba(2,18,68,0.45)]">
      <defs>
        <radialGradient id="medallionBg1" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#4F8DFC" />
          <stop offset="55%" stopColor="#1A54CC" />
          <stop offset="100%" stopColor="#0A2E8A" />
        </radialGradient>
        <linearGradient id="medallionRing1" x1="15" y1="10" x2="85" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#medallionBg1)" stroke="url(#medallionRing1)" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="39" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
      {/* Open Book */}
      <rect x="24" y="39" width="52" height="30" rx="5" fill="#F79806" />
      <path d="M27 34C35 32 44 34 50 39V64C44 60 35 58 27 60V34Z" fill="#FFFFFF" />
      <path d="M73 34C65 32 56 34 50 39V64C56 60 65 58 73 60V34Z" fill="#FFF7E6" />
      <path d="M50 39V64" stroke="#E2E8F0" strokeWidth="1.5" />
      <path d="M32 42H44M32 47H43M32 52H41" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 42H68M56 47H67M56 52H65" stroke="#F6C270" strokeWidth="2" strokeLinecap="round" />
    </svg>
    {/* Tiny floating white sparkles on right */}
    <svg aria-hidden="true" viewBox="0 0 28 32" fill="none" className="w-6 h-7 -ml-1 -mt-8 text-white/85">
      <path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6L10 3z" fill="currentColor" />
      <path d="M21 17l1.1 2.9 2.9 1.1-2.9 1.1L21 25l-1.1-2.9-2.9-1.1 2.9-1.1L21 17z" fill="currentColor" opacity="0.8" />
    </svg>
  </div>
);

const TargetMedallion = () => (
  <div className="relative flex items-center justify-center">
    <svg viewBox="0 0 100 100" fill="none" className="w-[116px] h-[116px] sm:w-[128px] sm:h-[128px] drop-shadow-[0_14px_28px_rgba(2,18,68,0.45)]">
      <defs>
        <radialGradient id="medallionBg2" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#4F8DFC" />
          <stop offset="55%" stopColor="#1A54CC" />
          <stop offset="100%" stopColor="#0A2E8A" />
        </radialGradient>
        <linearGradient id="medallionRing2" x1="15" y1="10" x2="85" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#medallionBg2)" stroke="url(#medallionRing2)" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="39" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
      {/* Target Rings */}
      <circle cx="49" cy="52" r="24" fill="#F79806" />
      <circle cx="49" cy="52" r="16.5" fill="#FFFFFF" />
      <circle cx="49" cy="52" r="9.5" fill="#F79806" />
      <circle cx="49" cy="52" r="3.8" fill="#FFFFFF" />
      {/* Dart Arrow */}
      <path d="M50 51L72 29" stroke="#0C173B" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 25L76 24L75 34L70.5 30.5L66 25Z" fill="#E2E8F0" />
      <circle cx="49" cy="52" r="2.2" fill="#0C173B" />
    </svg>
  </div>
);

const SmileMedallion = () => (
  <div className="relative flex items-center justify-center">
    <svg viewBox="0 0 100 100" fill="none" className="w-[116px] h-[116px] sm:w-[128px] sm:h-[128px] drop-shadow-[0_14px_28px_rgba(2,18,68,0.45)]">
      <defs>
        <radialGradient id="medallionBg3" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#4F8DFC" />
          <stop offset="55%" stopColor="#1A54CC" />
          <stop offset="100%" stopColor="#0A2E8A" />
        </radialGradient>
        <linearGradient id="medallionRing3" x1="15" y1="10" x2="85" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id="sunGold" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFE169" />
          <stop offset="60%" stopColor="#FFB81C" />
          <stop offset="100%" stopColor="#F59000" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#medallionBg3)" stroke="url(#medallionRing3)" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="39" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
      {/* Sun Face */}
      <circle cx="50" cy="50" r="24" fill="url(#sunGold)" />
      <ellipse cx="42" cy="38" rx="8" ry="4.5" fill="#FFFFFF" fillOpacity="0.4" transform="rotate(-24 42 38)" />
      {/* Happy Arched Eyes & Smile */}
      <path d="M39 47C40.2 44.5 43.8 44.5 45 47" stroke="#0C173B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M55 47C56.2 44.5 59.8 44.5 61 47" stroke="#0C173B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M41.5 55.5C44.2 60.2 55.8 60.2 58.5 55.5" stroke="#0C173B" strokeWidth="2.8" strokeLinecap="round" />
      {/* Cute tiny heart on lower-left */}
      <path
        d="M27.5 67.5s-4.5-2.8-4.5-5.6c0-1.4 1.1-2.5 2.5-2.5.8 0 1.5.4 2 1.1.5-.7 1.2-1.1 2-1.1 1.4 0 2.5 1.1 2.5 2.5 0 2.8-4.5 5.6-4.5 5.6z"
        fill="#FFC83D"
      />
    </svg>
  </div>
);

const pillars = [
  {
    title: "Warm, Human Teaching",
    description:
      "We build genuine mentorship relationships that help students feel safe, seen, and ready to learn.",
    illustration: OpenBookMedallion,
  },
  {
    title: "Structured for Results",
    description:
      "Clear study plans, thoughtful tutor feedback, and measurable progress every step of the way.",
    illustration: TargetMedallion,
  },
  {
    title: "Designed for Engagement",
    description:
      "Memorable live sessions and personal notes keep students motivated to return and stay consistent.",
    illustration: SmileMedallion,
  },
];

const WhyChooseUsSection = () => {
  const [hoveredNote, setHoveredNote] = useState(null); // "left" | "right" | null
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section
      id="why-studyhive"
      className="relative bg-gradient-to-b from-[#0337A4] via-[#063192] to-[#042370] text-white overflow-hidden"
    >
      {/* Top Sculpted Multi-Layered Wave (Exact #F7EEDF Banner Bottom -> Warm Sand Ribbon -> Bright Blue Swell -> #0337A4 Deep Blue) */}
      <div className="relative z-20 w-full overflow-hidden leading-none pointer-events-none -mt-[1px]">
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20 sm:h-28 lg:h-36 block"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="blueCrestGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3574E6" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#3B7DF0" stopOpacity="0.92" />
              <stop offset="72%" stopColor="#2664D8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1B55C8" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="sandRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E6D2B8" />
              <stop offset="100%" stopColor="#F0DFCB" />
            </linearGradient>
            <filter id="waveSoftShadow" x="-5%" y="-10%" width="110%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#011B5C" floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Layer 1: Bright Ocean-Blue Swell Ribbon ONLY (transparent beneath so section gradient shows with ZERO horizontal seam!) */}
          <path
            d="M0 64C68 20 150 22 232 72C312 120 402 108 505 74C595 44 685 68 795 104C915 142 1035 126 1155 88C1270 52 1365 56 1440 78V116C1360 92 1265 88 1150 116C1030 146 915 152 795 120C685 90 590 72 498 104C398 138 308 146 225 96C145 48 65 48 0 90V64Z"
            fill="url(#blueCrestGrad)"
          />

          {/* Layer 2: Warm Sand Ribbon (#F0DFCB) rising smoothly at mid-left & right */}
          <path
            d="M0 0H1440V64C1355 40 1260 44 1150 82C1025 126 905 142 785 104C665 66 565 26 455 56C365 80 315 112 245 86C165 56 90 10 0 54V0Z"
            fill="url(#sandRibbonGrad)"
            filter="url(#waveSoftShadow)"
          />

          {/* Layer 3: Exact Banner Bottom Cream (#F7EEDF) Foreground with crisp soft lip */}
          <path
            d="M0 0H1440V52C1355 28 1260 32 1150 70C1025 114 905 136 785 98C665 60 565 44 455 72C370 94 315 104 245 78C165 48 90 4 0 46V0Z"
            fill="#F7EEDF"
          />

          {/* Subtle warm-white highlight along the cream lip */}
          <path
            d="M0 46C90 4 165 48 245 78C315 104 370 94 455 72C565 44 665 60 785 98C905 136 1025 114 1150 70C1260 32 1355 28 1440 52"
            stroke="#FFFDF8"
            strokeOpacity="0.85"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Subtle Dribbble-Style Underwater / Ocean Decorative Noksha (Pinned Left & Right so always visible at every width) */}
      {/* Left Coral, Fish & Bubbles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute left-0 top-16 bottom-0 h-[calc(100%-4rem)] w-44 sm:w-56 lg:w-64"
        preserveAspectRatio="xMinYMax meet"
      >
        {/* Soft Rising Coral / Seaweed Silhouettes */}
        <g fill="#4E8EFF" fillOpacity="0.16">
          <path d="M18 760C16 680 -4 615 10 545C16 512 -2 485 8 460C16 440 34 462 32 494C40 456 58 424 72 436C84 448 62 496 54 528C72 504 96 478 106 494C116 510 86 550 70 582C90 566 116 556 122 574C126 592 90 622 76 660C94 652 116 654 114 672C112 690 82 706 78 760H18Z" />
          <path d="M112 760C112 706 98 662 110 618C116 594 134 606 128 636C142 614 160 610 166 626C170 642 146 670 138 698C154 684 174 688 172 704C170 720 144 732 142 760H112Z" />
        </g>
        {/* Cute Swimming Little Fish */}
        <g fill="#7BB2FF" fillOpacity="0.22">
          <path d="M78 185C96 171 122 171 138 185C122 199 96 199 78 185ZM82 185L65 174V196L82 185Z" />
          <path d="M88 345C102 334 122 334 134 345C122 356 102 356 88 345ZM91 345L78 336V354L91 345Z" />
        </g>
        {/* Floating Bubble Rings */}
        <g stroke="#93C5FD" strokeOpacity="0.28" strokeWidth="1.6">
          <circle cx="145" cy="115" r="7.5" />
          <circle cx="164" cy="134" r="3.5" />
          <circle cx="108" cy="252" r="5.5" />
          <circle cx="56" cy="308" r="4" />
        </g>
      </svg>

      {/* Right Coral, Fish, Bubbles & Starfish */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute right-0 top-16 bottom-0 h-[calc(100%-4rem)] w-44 sm:w-56 lg:w-64"
        preserveAspectRatio="xMaxYMax meet"
      >
        {/* Soft Rising Coral / Seaweed Silhouettes */}
        <g fill="#4E8EFF" fillOpacity="0.16">
          <path d="M242 760C244 680 264 615 250 545C244 512 262 485 252 460C244 440 226 462 228 494C220 456 202 424 188 436C176 448 198 496 206 528C188 504 164 478 154 494C144 510 174 550 190 582C170 566 144 556 138 574C134 592 170 622 184 660C166 652 144 654 146 672C148 690 178 706 182 760H242Z" />
          <path d="M148 760C148 706 162 662 150 618C144 594 126 606 132 636C118 614 100 610 94 626C90 642 114 670 122 698C106 684 86 688 88 704C90 720 116 732 118 760H148Z" />
        </g>
        {/* Cute Swimming Little Fish (facing left) */}
        <g fill="#7BB2FF" fillOpacity="0.22">
          <path d="M188 145C168 130 140 130 124 145C140 160 168 160 188 145ZM184 145L202 133V157L184 145Z" />
          <path d="M164 295C150 284 130 284 118 295C130 306 150 306 164 295ZM161 295L174 286V304L161 295Z" />
        </g>
        {/* Floating Bubble Rings */}
        <g stroke="#93C5FD" strokeOpacity="0.28" strokeWidth="1.6">
          <circle cx="194" cy="212" r="6" />
          <circle cx="210" cy="232" r="3.2" />
          <circle cx="118" cy="368" r="5" />
        </g>
      </svg>

      {/* Subtle Starfish Silhouette near Bottom-Right Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        fill="none"
        className="pointer-events-none absolute bottom-16 right-[26%] w-16 h-16"
      >
        <path
          d="M40 8L49 28L71 31L55 46L59 68L40 57L21 68L25 46L9 31L31 28L40 8Z"
          fill="#6EA8FF"
          fillOpacity="0.2"
        />
      </svg>

      {/* Soft Centered Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full bg-[#3A82FF]/20 blur-3xl"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-8 sm:pt-8 sm:pb-12 text-center">
        {/* Handwritten Golden Brush Script Tag with White Accent Dashes */}
        <div className="inline-flex items-center gap-4 mb-3">
          <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" className="w-7 h-6 sm:w-8 sm:h-7 text-white/95">
            <path d="M22 4L12 12M18 17L5 14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <p
            style={{ fontFamily: "var(--font-kaushan), var(--font-caveat), cursive" }}
            className="text-[2.75rem] sm:text-[3.4rem] lg:text-[3.85rem] text-[#FFC93C] leading-none tracking-wide"
          >
            Not just tutoring.
          </p>
          <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" className="w-7 h-6 sm:w-8 sm:h-7 text-white/95">
            <path d="M6 4L16 12M10 17L23 14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bold White Section Headline */}
        <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
          A place students want to come back to.
        </h2>

        <p className="text-[15.5px] sm:text-[17px] text-[#DCE9FF] max-w-2xl mx-auto mt-4 leading-relaxed font-medium">
          Every session is designed to combine warmth, structure, and real
          academic progress — so students feel supported, engaged, and
          confident.
        </p>

        {/* 3 Centered Pillars with Glossy Medallions & Subtle Vertical Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 mt-14 relative">
          {pillars.map((pillar, idx) => {
            const Illustration = pillar.illustration;
            return (
              <div
                key={pillar.title}
                className={`flex flex-col items-center text-center px-6 lg:px-8 group relative ${
                  idx !== 0 ? "md:border-l md:border-white/15" : ""
                }`}
              >
                <div className="mb-6 transition-transform duration-300 group-hover:-translate-y-1.5">
                  <Illustration />
                </div>
                <h3 className="font-display text-[21px] sm:text-[22px] font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[15px] text-[#D4E4FF] leading-[1.65] max-w-[290px]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Golden-Yellow Gradient Pill CTA */}
        <div className="mt-12">
          <Link
            href="/course"
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-b from-[#FFD452] via-[#FFB91D] to-[#F79A06] hover:from-[#FFDC6B] hover:to-[#FBA414] text-[#0C173B] font-bold text-[15px] transition-all shadow-[0_14px_30px_-8px_rgba(247,152,6,0.55),inset_0_1px_0_rgba(255,255,255,0.65)]"
          >
            Explore Study Sessions
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>

        {/* Bottom Centerpiece: Taped Sticky Notes + Curved Dashed Arrows + Chalkboard Owl Mascot */}
        <div className="mt-14 sm:mt-16 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4 max-w-5xl mx-auto">
          {/* Left Tilted Sticky Note with Masking Tape */}
          <div
            onMouseEnter={() => setHoveredNote("left")}
            onMouseLeave={() => setHoveredNote(null)}
            className="relative w-60 sm:w-64 bg-[#FAF5EB] text-[#0E2A6E] px-6 pt-7 pb-6 rounded-[4px] shadow-[0_18px_36px_-10px_rgba(2,14,54,0.45)] -rotate-6 hover:-rotate-2 transition-transform duration-300 text-center cursor-pointer"
          >
            {/* Translucent Masking Tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-7 bg-[#E2D3BC]/90 shadow-sm rotate-1"
            />
            <p className="font-script text-[1.7rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-normal">
              98% of students say live sessions make tough topics feel clear.
            </p>
            {/* Hand-drawn Orange Heart */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-honey-500 ml-auto mt-2"
            >
              <path
                d="M12 20s-6.5-4.3-7.5-8.2C3.8 9 5.8 6.5 8.4 6.5c1.5 0 2.8.8 3.6 2 .8-1.2 2.1-2 3.6-2 2.6 0 4.6 2.5 3.9 5.3C18.5 15.7 12 20 12 20z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Left Curved White Dashed Arrow */}
          <svg
            aria-hidden="true"
            viewBox="0 0 90 50"
            fill="none"
            className="hidden lg:block w-20 h-12 text-white/80 shrink-0 -mt-12"
          >
            <path
              d="M84 18C62 4 30 6 8 34"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            <path
              d="M7 24L7 35L17 34"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Center Wooden Chalkboard + StudyHive Owl Mascot */}
          <div className="relative flex flex-col items-center shrink-0 pt-2">
            {/* Wooden Framed Chalkboard */}
            <div className="relative w-[270px] sm:w-[300px] h-[165px] sm:h-[180px] rounded-[12px] bg-gradient-to-b from-[#D68C3B] to-[#A65E1B] p-[9px] shadow-[0_22px_45px_-12px_rgba(0,0,0,0.5)]">
              <div className="relative w-full h-full rounded-[6px] bg-[#18212E] overflow-hidden border border-black/30">
                {/* Subtle Chalkboard Doodles */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 160"
                  fill="none"
                  className="w-full h-full opacity-35"
                >
                  <path
                    d="M36 22l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1 3-8z"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M236 44s-9-6-9-11.5c0-3 2.3-5 5-5 1.8 0 3.2 1 4 2.4.8-1.4 2.2-2.4 4-2.4 2.7 0 5 2 5 5 0 5.5-9 11.5-9 11.5z"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M24 68c8-6 16 6 24 0s16 6 24 0M24 84c8-6 16 6 24 0s16 6 24 0"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M214 78c8-5 16 5 24 0s16 5 24 0M214 92c8-5 16 5 24 0s16 5 24 0"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              {/* Wooden Chalk Ledge */}
              <div className="absolute -bottom-1.5 -left-2 -right-2 h-3 rounded-full bg-gradient-to-b from-[#DF9747] to-[#9E5718] shadow-md" />
            </div>

            {/* Rive-style Rigged Teacher Owl Mascot standing in front of chalkboard */}
            <div className="relative z-10 -mt-[134px] sm:-mt-[146px] pt-2">
              <RiveOwlMascot
                variant="teacher"
                lookDirection={hoveredNote}
                excited={ctaHovered}
                showIdleBubble
                className="w-[158px] sm:w-[174px] h-auto drop-shadow-[0_16px_22px_rgba(2,14,54,0.48)]"
              />
            </div>
          </div>

          {/* Right Curved White Dashed Arrow */}
          <svg
            aria-hidden="true"
            viewBox="0 0 90 50"
            fill="none"
            className="hidden lg:block w-20 h-12 text-white/80 shrink-0 -mt-12"
          >
            <path
              d="M6 18C28 4 60 6 82 34"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            <path
              d="M83 24L83 35L73 34"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Right Tilted Sticky Note with Masking Tape */}
          <div
            onMouseEnter={() => setHoveredNote("right")}
            onMouseLeave={() => setHoveredNote(null)}
            className="relative w-60 sm:w-64 bg-[#FAF5EB] text-[#0E2A6E] px-6 pt-7 pb-6 rounded-[4px] shadow-[0_18px_36px_-10px_rgba(2,14,54,0.45)] rotate-6 hover:rotate-2 transition-transform duration-300 text-center cursor-pointer"
          >
            {/* Translucent Masking Tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-7 bg-[#E2D3BC]/90 shadow-sm -rotate-1"
            />
            <p className="font-script text-[1.7rem] sm:text-[1.85rem] font-bold leading-[1.18] tracking-normal">
              Shared tutor materials on one side. Personal notes on the other.
            </p>
            {/* Hand-drawn Orange Heart */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-honey-500 ml-auto mt-2"
            >
              <path
                d="M12 20s-6.5-4.3-7.5-8.2C3.8 9 5.8 6.5 8.4 6.5c1.5 0 2.8.8 3.6 2 .8-1.2 2.1-2 3.6-2 2.6 0 4.6 2.5 3.9 5.3C18.5 15.7 12 20 12 20z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Sculpted Multi-Layered Wave (mirroring top wave's 3D quality into #F0F7FE Ice Blue) */}
      <div className="relative z-20 w-full overflow-hidden leading-none pointer-events-none -mb-[1px] mt-6">
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20 sm:h-28 lg:h-36 block"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="bottomBlueLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B7DF0" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#2664D8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1B55C8" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="bottomBlueRight" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#3B7DF0" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#2664D8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1B55C8" stopOpacity="0.1" />
            </linearGradient>
            <filter id="bottomWaveShadow" x="-5%" y="-15%" width="110%" height="140%">
              <feDropShadow dx="0" dy="-4" stdDeviation="4" floodColor="#011B5C" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Layer 1: Sweeping Bright Royal-Blue Left & Right Ocean Crests (transparent top, ZERO horizontal seam!) */}
          <path
            d="M0 16C110 26 215 92 365 110C510 126 620 82 760 100V150H0V16Z"
            fill="url(#bottomBlueLeft)"
          />
          <path
            d="M1440 22C1320 34 1215 98 1065 112C920 126 815 86 680 102V150H1440V22Z"
            fill="url(#bottomBlueRight)"
          />

          {/* Subtle luminous rim on left & right blue crests */}
          <path
            d="M0 16C110 26 215 92 365 110C450 120 530 105 620 96"
            stroke="#7CB3FF"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          <path
            d="M1440 22C1320 34 1215 98 1065 112C975 120 895 106 810 98"
            stroke="#7CB3FF"
            strokeOpacity="0.45"
            strokeWidth="2"
          />

          {/* Layer 2: Soft Ice-Blue Back Ribbon */}
          <path
            d="M0 56C155 116 320 124 495 88C675 50 835 128 1030 102C1205 78 1320 112 1440 86V150H0V56Z"
            fill="#DCEBFF"
            fillOpacity="0.6"
          />

          {/* Layer 3: Crisp Foreground Ice-Blue (#F0F7FE) Wave matching StudySession bg */}
          <path
            d="M0 72C165 130 335 72 525 92C715 112 870 138 1070 104C1235 76 1340 122 1440 96V150H0V72Z"
            fill="#F0F7FE"
            filter="url(#bottomWaveShadow)"
          />
        </svg>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
