"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import useAuth from "../hook/useAuth";

/**
 * Animated cartoon StudyHive Owl Mascot:
 * - Live cursor eye-tracking & blinking eyes
 * - Waving wing, cheerful flutter, cheeky wink, hop, wiggle & peekaboo reactions
 * - Swinging graduation tassel & cap pop
 * - coverEyes={true}: smoothly lifts both wings to hide its eyes (for CVC / password privacy!)
 */
export const OwlCharacterSvg = ({
  className = "w-28 h-28",
  coverEyes = false,
  mood = "idle", // "idle" | "wink" | "cheer" | "wiggle" | "peek" | "dizzy"
  gaze = { x: 0, y: 0 },
}) => {
  const isCovering = coverEyes || mood === "peek";
  const isWink = mood === "wink";
  const isCheer = mood === "cheer";
  const isDizzy = mood === "dizzy";
  const isWiggle = mood === "wiggle";

  return (
    <svg
      viewBox="0 0 116 122"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      {/* Tiny Golden Sparkles & Cheer Confetti */}
      <g className={isCheer || isDizzy ? "animate-confetti-pop" : "animate-sparkle-float"}>
        <path
          d="M14 38L16.2 43.2L21.4 45.4L16.2 47.6L14 52.8L11.8 47.6L6.6 45.4L11.8 43.2L14 38Z"
          fill="#FCA926"
        />
        <circle cx="99" cy="40" r="2.4" fill="#FFC93C" opacity="0.9" />
        {(isCheer || isWiggle) && (
          <>
            <rect x="20" y="18" width="5" height="5" rx="1.2" transform="rotate(20 20 18)" fill="#3B7BF8" />
            <circle cx="94" cy="20" r="3" fill="#FF7043" />
          </>
        )}
      </g>

      {/* Dizzy Stars */}
      {isDizzy && (
        <g className="animate-sparkle-float">
          <path d="M32 10L34 14.5L38.5 16.5L34 18.5L32 23L30 18.5L25.5 16.5L30 14.5L32 10Z" fill="#FFC93C" />
          <path d="M84 9L86 13.5L90.5 15.5L86 17.5L84 22L82 17.5L77.5 15.5L82 13.5L84 9Z" fill="#FF8A65" />
        </g>
      )}

      {/* Chubby Golden Body (gentle breathing) */}
      <g className="animate-owl-breathe" style={{ transformOrigin: "58px 82px" }}>
        <ellipse cx="58" cy="74" rx="30" ry="31" fill="#F79806" />
        {/* Warm Cream Belly */}
        <ellipse cx="58" cy="85" rx="19" ry="17" fill="#FEF1CF" />
        {/* Cute Feet */}
        <ellipse cx="47" cy="105" rx="6.5" ry="4" fill="#F07D00" />
        <ellipse cx="69" cy="105" rx="6.5" ry="4" fill="#F07D00" />
      </g>

      {/* Warm Cream Heart-Shaped Owl Face */}
      <path
        d="M58 49C52 43 37 44 36 58C35 70 46 74 58 73C70 74 81 70 80 58C79 44 64 43 58 49Z"
        fill="#FEF1CF"
      />

      {/* Rosy Cheeks */}
      <ellipse
        cx="39"
        cy="65"
        rx={isWink || isCheer || isDizzy ? "4.8" : "3.8"}
        ry={isWink || isCheer || isDizzy ? "2.8" : "2.2"}
        fill="#FF8A65"
        fillOpacity={isWink || isCheer || isDizzy ? "0.68" : "0.45"}
      />
      <ellipse
        cx="77"
        cy="65"
        rx={isWink || isCheer || isDizzy ? "4.8" : "3.8"}
        ry={isWink || isCheer || isDizzy ? "2.8" : "2.2"}
        fill="#FF8A65"
        fillOpacity={isWink || isCheer || isDizzy ? "0.68" : "0.45"}
      />

      {/* Expressive Eyes — hidden cleanly when coverEyes/peek is active */}
      {!isCovering && (
        <>
          {isDizzy ? (
            <g stroke="#0C173B" strokeWidth="2.2" strokeLinecap="round" fill="none">
              <path d="M43 55L50 62M50 55L43 62" />
              <path d="M66 55L73 62M73 55L66 62" />
            </g>
          ) : isWink ? (
            <g>
              <rect x="43" y="53" width="7.5" height="12" rx="3.75" fill="#0C173B" />
              <circle cx="45.5" cy="56.2" r="1.7" fill="#FFFFFF" />
              <path
                d="M65 60C67.2 56.5 72.8 56.5 75 60"
                stroke="#0C173B"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : isCheer ? (
            /* Happy smiling curved eyes */
            <g stroke="#0C173B" strokeWidth="2.4" strokeLinecap="round" fill="none">
              <path d="M42.5 60C44.8 56 49.8 56 52 60" />
              <path d="M64 60C66.2 56 71.2 56 73.5 60" />
            </g>
          ) : (
            /* Animated Blinking + Subtle Cursor-Tracking Eyes */
            <g className="animate-owl-blink">
              <g
                style={{
                  transition: "transform 0.14s ease-out",
                  transform: `translate(${gaze.x}px, ${gaze.y}px)`,
                }}
              >
                <rect x="43" y="53" width="7.5" height="12" rx="3.75" fill="#0C173B" />
                <circle cx="45.5" cy="56.2" r="1.7" fill="#FFFFFF" />
                <rect x="65.5" y="53" width="7.5" height="12" rx="3.75" fill="#0C173B" />
                <circle cx="68" cy="56.2" r="1.7" fill="#FFFFFF" />
              </g>
            </g>
          )}
        </>
      )}

      {/* Cute Smiling Beak */}
      <path
        d="M53 63.5C53 61.5 55.2 60 58 60C60.8 60 63 61.5 63 63.5C63 66.8 59.5 70 58 70C56.5 70 53 66.8 53 63.5Z"
        fill="#F58200"
      />
      {isDizzy ? (
        <circle cx="58" cy="65.2" r="2" fill="#0C173B" />
      ) : (
        <path
          d="M55.3 64.3C56.4 66.1 59.6 66.1 60.7 64.3"
          stroke="#0C173B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}

      {/* Slightly Tilted Royal-Blue Graduation Cap */}
      <g
        className={isCheer || isDizzy ? "animate-owl-cap-pop" : ""}
        transform={isCheer || isDizzy ? undefined : "rotate(-7 58 32)"}
      >
        <path
          d="M39 35C45 31 71 31 77 35V44C71 48 45 48 39 44V35Z"
          fill="#1D4ED8"
        />
        <path d="M58 14L92 26.5L58 39L24 26.5L58 14Z" fill="#3B7BF8" />
        {/* Swinging Golden Tassel */}
        <g className="animate-tassel-swing" style={{ transformOrigin: "30px 28px" }}>
          <path
            d="M30 28V44"
            stroke="#FFC93C"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path d="M26.5 43L30 50L33.5 43H26.5Z" fill="#F79806" />
        </g>
      </g>

      {/* Left Wing — rests/flutters normally, swings UP over left eye ONLY when coverEyes/peek */}
      <g
        className={isCovering ? "" : isCheer ? "animate-owl-cheer-wing-left" : "animate-owl-wing-left"}
        style={{
          transformOrigin: isCovering ? "27px 74px" : "34px 72px",
          transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
          transform: isCovering
            ? "translate(19px, -15px) rotate(-26deg) scale(1.1)"
            : undefined,
        }}
      >
        <ellipse
          cx="27"
          cy="74"
          rx="10"
          ry="15"
          transform="rotate(24 27 74)"
          fill="#EB8C00"
        />
      </g>

      {/* Right Wing — waves normally, swings UP over right eye ONLY when coverEyes/peek */}
      <g
        className={isCovering ? "" : isCheer ? "animate-owl-cheer-wing-right" : "animate-owl-wave"}
        style={{
          transformOrigin: isCovering ? "89px 68px" : "83px 72px",
          transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
          transform: isCovering
            ? "translate(-19px, -9px) rotate(26deg) scale(1.1)"
            : undefined,
        }}
      >
        <ellipse
          cx="89"
          cy="68"
          rx="10"
          ry="15"
          transform="rotate(-32 89 68)"
          fill="#EB8C00"
        />
      </g>
    </svg>
  );
};

const CLICK_REACTIONS = [
  { mood: "wink", anim: "animate-owl-hop", duration: 1100 },
  { mood: "wiggle", anim: "animate-owl-wiggle-funny", duration: 950 },
  { mood: "cheer", anim: "animate-owl-hop", duration: 1300 },
  { mood: "peek", anim: "", duration: 950 },
];

const InteractiveOwlMascot = () => {
  const { user } = useAuth();
  const buttonRef = useRef(null);
  const moodTimerRef = useRef(null);
  const rapidClickRef = useRef({ count: 0, timer: null });

  const [greetingIndex, setGreetingIndex] = useState(0);
  const [clickStep, setClickStep] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [mood, setMood] = useState("idle");
  const [bodyAnim, setBodyAnim] = useState("");
  const [customLine, setCustomLine] = useState(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  const firstName = user?.displayName
    ? user.displayName.split(" ")[0]
    : null;

  const greetings = firstName
    ? [
        `Hi ${firstName}! Ready to study? 👋`,
        `Let's crush today's goals, ${firstName}! 🚀`,
        `Need a verified tutor, ${firstName}? 🎓`,
        `Peekaboo, ${firstName}! 🙈✨`,
      ]
    : [
        "Hi there! Ready to study? 👋",
        "Explore live study sessions! 🚀",
        "Need a verified tutor? 🎓",
        "Peekaboo! Join StudyHive ✨",
      ];

  useEffect(() => {
    const showTimer = setTimeout(() => setShowBubble(true), 1600);
    const hideTimer = setTimeout(() => setShowBubble(false), 6400);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [firstName]);

  // Subtle live cursor eye-tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.4;
      const scale = Math.min(dist / 240, 1);
      setGaze({
        x: (dx / dist) * maxOffset * scale,
        y: (dy / dist) * maxOffset * scale,
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (rapidClickRef.current.timer) clearTimeout(rapidClickRef.current.timer);
    };
  }, []);

  if (dismissed) return null;

  const handleMascotClick = () => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);

    // Track rapid pokes for funny dizzy easter egg
    rapidClickRef.current.count += 1;
    if (rapidClickRef.current.timer) clearTimeout(rapidClickRef.current.timer);
    rapidClickRef.current.timer = setTimeout(() => {
      rapidClickRef.current.count = 0;
    }, 1500);

    setShowBubble(true);

    if (rapidClickRef.current.count >= 4) {
      rapidClickRef.current.count = 0;
      setMood("dizzy");
      setBodyAnim("animate-owl-wiggle-funny");
      setCustomLine("Whoa! That tickles! 🪶😂");
      moodTimerRef.current = setTimeout(() => {
        setMood("idle");
        setBodyAnim("");
        setCustomLine(null);
      }, 1900);
      return;
    }

    const nextStep = (clickStep + 1) % CLICK_REACTIONS.length;
    const reaction = CLICK_REACTIONS[clickStep % CLICK_REACTIONS.length];

    setClickStep(nextStep);
    setGreetingIndex((prev) => (prev + 1) % greetings.length);
    setCustomLine(null);
    setMood(reaction.mood);
    setBodyAnim(reaction.anim);

    moodTimerRef.current = setTimeout(() => {
      setMood("idle");
      setBodyAnim("");
    }, reaction.duration);
  };

  const activeText = customLine || greetings[greetingIndex];

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2 select-none"
      onMouseEnter={() => setShowBubble(true)}
      onMouseLeave={() => {
        if (mood === "idle") setShowBubble(false);
      }}
    >
      {/* Interactive Speech Bubble */}
      {showBubble && (
        <div className="animate-bubble-pop relative rounded-2xl rounded-br-sm bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_14px_34px_-10px_rgba(12,23,59,0.22)] px-4 py-2.5 text-xs font-bold text-[#0C173B] flex items-center gap-2.5 max-w-[270px]">
          <span className="leading-snug">{activeText}</span>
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

      {/* Clickable Upgraded Animated Cartoon Owl */}
      <button
        ref={buttonRef}
        type="button"
        onClick={handleMascotClick}
        aria-label="StudyHive Owl Mascot — click to interact"
        className={`group relative w-16 h-[70px] sm:w-[78px] sm:h-[84px] flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none ${bodyAnim}`}
      >
        <OwlCharacterSvg
          mood={mood}
          gaze={gaze}
          className="w-full h-full drop-shadow-[0_10px_18px_rgba(12,23,59,0.22)] animate-float-slow"
        />
      </button>
    </div>
  );
};

export default InteractiveOwlMascot;
