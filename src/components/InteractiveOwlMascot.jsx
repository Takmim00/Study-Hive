"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const GREETINGS = [
  "Hi there! 👋",
  "Hello! Ready to learn? ✨",
  "Need a tutor today? 🎓",
  "Let's crush your exams! 🚀",
];

/**
 * Animated cartoon StudyHive Owl Mascot with blinking eyes, waving wing,
 * swinging graduation tassel, and interactive speech bubbles.
 */
export const OwlCharacterSvg = ({ className = "w-28 h-28" }) => (
  <svg
    viewBox="0 0 110 118"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Tiny Golden Sparkle */}
    <path
      d="M14 38L16.2 43.2L21.4 45.4L16.2 47.6L14 52.8L11.8 47.6L6.6 45.4L11.8 43.2L14 38Z"
      fill="#FCA926"
    />

    {/* Left Wing (gentle rest) */}
    <ellipse
      cx="24"
      cy="72"
      rx="10"
      ry="15"
      transform="rotate(24 24 72)"
      fill="#EB8C00"
    />

    {/* Right Wing (animated friendly wave!) */}
    <g className="animate-owl-wave">
      <ellipse
        cx="86"
        cy="66"
        rx="10"
        ry="15"
        transform="rotate(-32 86 66)"
        fill="#EB8C00"
      />
    </g>

    {/* Chubby Golden Body */}
    <ellipse cx="55" cy="72" rx="30" ry="31" fill="#F79806" />

    {/* Warm Cream Belly */}
    <ellipse cx="55" cy="83" rx="19" ry="17" fill="#FEF1CF" />

    {/* Warm Cream Heart-Shaped Owl Face */}
    <path
      d="M55 47C49 41 34 42 33 56C32 68 43 72 55 71C67 72 78 68 77 56C76 42 61 41 55 47Z"
      fill="#FEF1CF"
    />

    {/* Animated Blinking Eyes */}
    <g className="animate-owl-blink">
      <rect x="40" y="51" width="7.5" height="12" rx="3.75" fill="#0C173B" />
      <circle cx="42.5" cy="54.2" r="1.7" fill="#FFFFFF" />
      <rect x="62.5" y="51" width="7.5" height="12" rx="3.75" fill="#0C173B" />
      <circle cx="65" cy="54.2" r="1.7" fill="#FFFFFF" />
    </g>

    {/* Cute Smiling Beak */}
    <path
      d="M50 61.5C50 59.5 52.2 58 55 58C57.8 58 60 59.5 60 61.5C60 64.8 56.5 68 55 68C53.5 68 50 64.8 50 61.5Z"
      fill="#F58200"
    />
    <path
      d="M52.3 62.3C53.4 64.1 56.6 64.1 57.7 62.3"
      stroke="#0C173B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* Cute Feet */}
    <ellipse cx="44" cy="103" rx="6.5" ry="4" fill="#F07D00" />
    <ellipse cx="66" cy="103" rx="6.5" ry="4" fill="#F07D00" />

    {/* Slightly Tilted Royal-Blue Graduation Cap */}
    <g transform="rotate(-7 55 30)">
      <path
        d="M36 33C42 29 68 29 74 33V42C68 46 42 46 36 42V33Z"
        fill="#1D4ED8"
      />
      <path d="M55 12L89 24.5L55 37L21 24.5L55 12Z" fill="#3B7BF8" />
      {/* Swinging Golden Tassel */}
      <g className="animate-tassel-swing">
        <path
          d="M27 26V42"
          stroke="#FFC93C"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M23.5 41L27 48L30.5 41H23.5Z" fill="#F79806" />
      </g>
    </g>
  </svg>
);

const InteractiveOwlMascot = () => {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Brief friendly auto-greet after page load, then auto-hide cleanly
  useEffect(() => {
    const showTimer = setTimeout(() => setShowBubble(true), 1800);
    const hideTimer = setTimeout(() => setShowBubble(false), 6200);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (dismissed) return null;

  const handleMascotClick = () => {
    setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    setShowBubble(true);
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-40 hidden sm:flex flex-col items-end gap-2 select-none"
      onMouseEnter={() => setShowBubble(true)}
      onMouseLeave={() => setShowBubble(false)}
    >
      {/* Interactive Speech Bubble */}
      {showBubble && (
        <div className="animate-bubble-pop relative rounded-2xl rounded-br-sm bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_14px_34px_-10px_rgba(12,23,59,0.2)] px-4 py-2.5 text-xs font-bold text-[#0C173B] flex items-center gap-2.5">
          <span>{GREETINGS[greetingIndex]}</span>
          <Link
            href="/course"
            className="text-royal-600 hover:underline font-extrabold"
          >
            Explore
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label="Hide mascot"
            className="ml-1 text-[#9AA6BF] hover:text-[#0C173B] text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* Clickable Animated Cartoon Owl */}
      <button
        type="button"
        onClick={handleMascotClick}
        aria-label="StudyHive Owl Mascot — click to say hi"
        className="group relative w-[74px] h-[78px] flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none"
      >
        <OwlCharacterSvg className="w-full h-full drop-shadow-[0_10px_18px_rgba(12,23,59,0.22)] animate-float-slow" />
      </button>
    </div>
  );
};

export default InteractiveOwlMascot;
