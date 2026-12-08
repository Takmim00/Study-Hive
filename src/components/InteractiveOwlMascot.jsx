"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import useAuth from "../hook/useAuth";

/**
 * Animated cartoon StudyHive Owl Mascot:
 * - Blinking eyes
 * - Waving wing
 * - Swinging graduation tassel
 * - coverEyes={true}: smoothly lifts both wings to hide its eyes (for CVC / password privacy!)
 */
export const OwlCharacterSvg = ({
  className = "w-28 h-28",
  coverEyes = false,
}) => (
  <svg
    viewBox="0 0 110 118"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Tiny Golden Sparkles */}
    <path
      d="M14 38L16.2 43.2L21.4 45.4L16.2 47.6L14 52.8L11.8 47.6L6.6 45.4L11.8 43.2L14 38Z"
      fill="#FCA926"
    />
    <circle cx="96" cy="40" r="2.2" fill="#FFC93C" opacity="0.85" />

    {/* Chubby Golden Body */}
    <ellipse cx="55" cy="72" rx="30" ry="31" fill="#F79806" />

    {/* Warm Cream Belly */}
    <ellipse cx="55" cy="83" rx="19" ry="17" fill="#FEF1CF" />

    {/* Warm Cream Heart-Shaped Owl Face */}
    <path
      d="M55 47C49 41 34 42 33 56C32 68 43 72 55 71C67 72 78 68 77 56C76 42 61 41 55 47Z"
      fill="#FEF1CF"
    />

    {/* Rosy Cheeks */}
    <ellipse cx="36" cy="63" rx="3.8" ry="2.2" fill="#FF8A65" fillOpacity="0.45" />
    <ellipse cx="74" cy="63" rx="3.8" ry="2.2" fill="#FF8A65" fillOpacity="0.45" />

    {/* Animated Blinking Eyes */}
    <g className={coverEyes ? "opacity-30" : "animate-owl-blink"}>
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

    {/* Left Wing — rests at side normally, swings UP over left eye when coverEyes=true */}
    <g
      style={{
        transformOrigin: "30px 70px",
        transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: coverEyes
          ? "translate(11px, -16px) rotate(-52deg)"
          : "translate(0px, 0px) rotate(0deg)",
      }}
    >
      <ellipse
        cx="24"
        cy="72"
        rx="10"
        ry="15"
        transform="rotate(24 24 72)"
        fill="#EB8C00"
      />
    </g>

    {/* Right Wing — waves normally, swings UP over right eye when coverEyes=true */}
    <g
      className={coverEyes ? "" : "animate-owl-wave"}
      style={{
        transformOrigin: "80px 70px",
        transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: coverEyes
          ? "translate(-11px, -12px) rotate(54deg)"
          : undefined,
      }}
    >
      <ellipse
        cx="86"
        cy="66"
        rx="10"
        ry="15"
        transform="rotate(-32 86 66)"
        fill="#EB8C00"
      />
    </g>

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
  const { user } = useAuth();
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [isPeek, setIsPeek] = useState(false);

  const firstName = user?.displayName
    ? user.displayName.split(" ")[0]
    : null;

  const greetings = firstName
    ? [
        `Hi ${firstName}! 👋`,
        `Ready to learn, ${firstName}? ✨`,
        `Let's crush today's goals, ${firstName}! 🚀`,
        `Need a tutor, ${firstName}? 🎓`,
      ]
    : [
        "Hi there! 👋",
        "Hello! Ready to study? ✨",
        "Need a verified tutor? 🎓",
        "Join StudyHive for free! 🚀",
      ];

  useEffect(() => {
    const showTimer = setTimeout(() => setShowBubble(true), 1600);
    const hideTimer = setTimeout(() => setShowBubble(false), 6400);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [firstName]);

  if (dismissed) return null;

  const handleMascotClick = () => {
    setGreetingIndex((prev) => (prev + 1) % greetings.length);
    setShowBubble(true);
    // Cute playful peekaboo blink on every 3rd click
    setIsPeek(true);
    setTimeout(() => setIsPeek(false), 650);
  };

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2 select-none"
      onMouseEnter={() => setShowBubble(true)}
      onMouseLeave={() => setShowBubble(false)}
    >
      {/* Interactive Speech Bubble */}
      {showBubble && (
        <div className="animate-bubble-pop relative rounded-2xl rounded-br-sm bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_14px_34px_-10px_rgba(12,23,59,0.22)] px-4 py-2.5 text-xs font-bold text-[#0C173B] flex items-center gap-2.5 max-w-[260px]">
          <span className="truncate">{greetings[greetingIndex]}</span>
          <Link
            href={user ? "/course" : "/register"}
            className="text-royal-600 hover:underline font-extrabold shrink-0"
          >
            {user ? "Courses" : "Join"}
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            aria-label="Hide mascot"
            className="ml-0.5 text-[#9AA6BF] hover:text-[#0C173B] text-xs shrink-0"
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
        className="group relative w-16 h-[68px] sm:w-[76px] sm:h-[80px] flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none"
      >
        <OwlCharacterSvg
          coverEyes={isPeek}
          className="w-full h-full drop-shadow-[0_10px_18px_rgba(12,23,59,0.22)] animate-float-slow"
        />
      </button>
    </div>
  );
};

export default InteractiveOwlMascot;
