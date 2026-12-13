"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import RiveOwlMascot from "../components/RiveOwlMascot";

const Banner = () => {
  const [ctaHovered, setCtaHovered] = useState(false);
  return (
    <section className="relative bg-gradient-to-b from-[#FBF7F4] via-[#FBF7F4] via-[72%] to-[#F7EEDF] overflow-hidden pt-4 pb-10 lg:pt-6 lg:pb-12">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            {/* Warm Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FDF0DC] text-[#0C173B] text-[13.5px] sm:text-[14px] font-medium tracking-tight">
              <svg
                aria-hidden="true"
                className="w-[17px] h-[17px] text-honey-500 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
                <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
              </svg>
              <span>Confidence. Curiosity. Capability.</span>
            </div>

            {/* 3-Line Bold Headline + Accent + Curved Underline */}
            <div className="space-y-4">
              <h1 className="font-display text-[2.85rem] sm:text-[3.75rem] lg:text-[4.45rem] font-extrabold text-[#0C173B] leading-[1.06] tracking-[-0.028em]">
                <span className="block">Collaborative</span>
                <span className="block">tutoring you&apos;ll</span>
                <span className="relative inline-block text-honey-500 pb-3.5">
                  look forward to.
                  {/* 3-Ray Accent Sparkle */}
                  <svg
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-2 -right-8 w-7 h-7 text-honey-500"
                    viewBox="0 0 28 28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  >
                    <path d="M8 5l-1 5" />
                    <path d="M16 7l-4 4" />
                    <path d="M21 15l-5 1" />
                  </svg>
                  {/* Subtle Curved Amber Swoosh Underline */}
                  <svg
                    aria-hidden="true"
                    className="absolute left-0 bottom-0 w-[86%] h-3 text-honey-500"
                    viewBox="0 0 320 14"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 10.5C82 2.5 208 1.5 318 6.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-[16.5px] sm:text-[18.5px] text-[#1D2A4A] font-medium leading-relaxed max-w-lg">
                Live study sessions &amp; verified subject tutors for every
                learner.
              </p>
            </div>

            {/* Dual Pill CTAs: Solid Royal Blue + Crisp Outlined Royal Blue */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/course"
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-[15px] sm:text-[15.5px] font-semibold transition-all shadow-[0_10px_24px_-8px_rgba(2,44,224,0.45)]"
              >
                Explore Study Sessions
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tutor"
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-transparent hover:bg-royal-600/5 border-[1.5px] border-royal-600 text-royal-600 text-[15px] sm:text-[15.5px] font-semibold transition-colors"
              >
                Browse Tutors
              </Link>
            </div>

            {/* 3-Item Trust Row with Circular Warm Badges & Vertical Hairline Dividers */}
            <div className="pt-6 flex flex-wrap lg:flex-nowrap items-center gap-y-3 text-[13px] sm:text-[13.5px] font-medium text-[#182442]">
              <div className="flex items-center gap-2.5 pr-4 whitespace-nowrap">
                <span className="w-11 h-11 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <circle cx="12" cy="9.5" r="6" />
                    <path d="M8.5 14.5L7 21l5-2.6L17 21l-1.5-6.5" />
                    <path
                      d="M12 6.8l.85 1.72 1.9.28-1.38 1.34.33 1.9L12 11.14l-1.7.9.33-1.9-1.38-1.34 1.9-.28L12 6.8z"
                      fill="#FDF0DC"
                    />
                  </svg>
                </span>
                <span>1,200+ Verified Tutors</span>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:block w-px h-8 bg-[#E7DFD5] mr-4 shrink-0"
              />

              <div className="flex items-center gap-2.5 pr-4 whitespace-nowrap">
                <span className="w-11 h-11 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 3.2L3.5 10.2a1 1 0 00.64 1.77H6v7.5a1 1 0 001 1h10a1 1 0 001-1v-7.5h1.86a1 1 0 00.64-1.77L12 3.2z" />
                    <circle cx="12" cy="14.2" r="2.2" fill="#FDF0DC" />
                  </svg>
                </span>
                <span>Online &amp; Flexible</span>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:block w-px h-8 bg-[#E7DFD5] mr-4 shrink-0"
              />

              <div className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="w-11 h-11 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2.5L4.5 5.6v5.7c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V5.6L12 2.5z" />
                    <path
                      d="M12 15.2s-3.3-2.1-3.3-4.3c0-1.1.85-1.95 1.9-1.95.62 0 1.15.32 1.4.82.25-.5.78-.82 1.4-.82 1.05 0 1.9.85 1.9 1.95 0 2.2-3.3 4.3-3.3 4.3z"
                      fill="#FDF0DC"
                    />
                  </svg>
                </span>
                <span>25k+ Happy Students</span>
              </div>
            </div>
          </div>

          {/* Right Seamless Studio-Cutout Composite + Floating Mascot Card */}
          <div className="lg:col-span-6">
            <div className="relative lg:-mr-4 pb-4 sm:pb-6">
              <img
                src="/images/hero-banner.jpg"
                alt="Smiling tutor and student collaborating over a notebook on StudyHive"
                className="w-full h-auto object-contain mix-blend-multiply select-none"
              />

              {/* Floating Callout Card positioned cleanly over the bottom curve of the wooden desk */}
              <div className="sm:absolute sm:bottom-6 sm:left-10 sm:right-2 mt-3 sm:mt-0 rounded-[26px] bg-[#FDFBF9]/95 backdrop-blur-sm shadow-[0_22px_50px_-14px_rgba(12,23,59,0.14),0_4px_14px_-4px_rgba(12,23,59,0.04)] px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4">
                {/* Left Warm Circle Gift/Study Kit Icon */}
                <div className="w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#FDF0DC] flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-7 h-7"
                    viewBox="0 0 32 32"
                    fill="none"
                  >
                    <rect
                      x="6"
                      y="13"
                      width="20"
                      height="13"
                      rx="2.5"
                      fill="#F79806"
                    />
                    <rect
                      x="5"
                      y="10"
                      width="22"
                      height="4.5"
                      rx="1.5"
                      fill="#FCA926"
                    />
                    <rect x="14.5" y="10" width="3" height="16" fill="#022CE0" />
                    <path
                      d="M16 10c-2.8-3.8-6.5-3.2-6.5-.8 0 1.5 2.5 1.8 6.5.8zM16 10c2.8-3.8 6.5-3.2 6.5-.8 0 1.5-2.5 1.8-6.5.8z"
                      stroke="#022CE0"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Center Copy */}
                <div className="min-w-0 flex-1 pr-1">
                  <p className="font-display text-[17px] sm:text-[18px] font-bold text-[#0C173B] leading-snug">
                    A different kind of study space
                  </p>
                  <p className="text-[13px] sm:text-[13.5px] text-[#3A4664] mt-1 leading-[1.55]">
                    Every booked session unlocks shared tutor materials &amp;
                    your own personal study notes dashboard.
                  </p>
                </div>

                {/* Right Rive-style Rigged Owl Mascot popping over top-right edge */}
                <div className="hidden sm:block relative shrink-0 -mt-10 -mb-2 -mr-1">
                  <RiveOwlMascot
                    variant="hero"
                    excited={ctaHovered}
                    showIdleBubble
                    className="w-[116px] lg:w-[126px] h-auto drop-shadow-[0_14px_20px_rgba(12,23,59,0.2)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
