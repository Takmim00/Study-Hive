"use client";

import { ArrowLeft, BookOpen, Home } from "lucide-react";
import Link from "next/link";
import { OwlCharacterSvg } from "../components/InteractiveOwlMascot";

export default function NotFound() {
  return (
    <section className="relative min-h-screen bg-cream flex items-center justify-center px-5 py-16 overflow-hidden">
      {/* Subtle Ambient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-honey-100/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-royal-100/70 blur-3xl"
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center animate-fade-up">
        {/* Speech Bubble Above Mascot */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs sm:text-sm font-bold mb-6 shadow-sm">
          <span>Oops! Looks like this study room moved 👋</span>
        </div>

        {/* Stylized 4 [Animated Owl] 4 */}
        <div className="flex items-center justify-center gap-2 sm:gap-5 mb-6 select-none">
          <span className="font-display text-[6.5rem] sm:text-[9.5rem] font-extrabold text-[#0C173B] leading-none tracking-tighter">
            4
          </span>
          <div className="animate-float-slow -mt-3">
            <OwlCharacterSvg className="w-28 h-30 sm:w-40 sm:h-44 drop-shadow-[0_18px_28px_rgba(12,23,59,0.16)]" />
          </div>
          <span className="font-display text-[6.5rem] sm:text-[9.5rem] font-extrabold text-honey-500 leading-none tracking-tighter">
            4
          </span>
        </div>

        <p
          style={{
            fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
          }}
          className="text-2xl sm:text-3xl text-honey-500 mb-2"
        >
          Page not found
        </p>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0C173B] tracking-tight">
          We couldn&apos;t find the page you&apos;re looking for.
        </h1>

        <p className="text-sm sm:text-base text-[#475573] mt-3 max-w-md mx-auto leading-relaxed">
          The link may be broken or the session may have moved. Head back to the
          homepage or explore our live study sessions.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm sm:text-[15px] font-bold transition-all shadow-[0_12px_26px_-8px_rgba(59,123,248,0.5)] hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/course"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-royal-50 border-[1.5px] border-royal-600 text-royal-600 text-sm sm:text-[15px] font-bold transition-all"
          >
            <BookOpen className="w-4 h-4" />
            Explore Sessions
          </Link>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7A99] hover:text-[#0C173B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Go back to previous page
        </button>
      </div>
    </section>
  );
}
