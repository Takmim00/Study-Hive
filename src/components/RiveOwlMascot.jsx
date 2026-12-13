"use client";

import { useEffect, useRef, useState } from "react";
import useAuth from "../hook/useAuth";

/**
 * Rive-style interactive rigged StudyHive Owl Mascot with Funny Comedy Reactions:
 * - Real-time cursor eye-tracking & head tilt
 * - Rapid-poke Dizzy / Tickle comedy mode (spiral eyes + cap pop + funny lines!)
 * - Sleepy Zzz idle mode after 15s inactivity (startles awake when mouse moves!)
 * - Cheeky wink & playful study jokes on click
 * - Password eye-covering (`coverEyes`) & section-aware gaze (`lookDirection`)
 */
const RiveOwlMascot = ({
  variant = "hero", // "hero" | "teacher" | "explorer" | "celebrate" | "support" | "auth"
  lookDirection = null, // "left" | "right" | null
  excited = false,
  coverEyes = false,
  showIdleBubble = false,
  className = "w-[120px] h-auto",
}) => {
  const { user } = useAuth();
  const svgRef = useRef(null);
  const pokeCountRef = useRef(0);
  const pokeResetRef = useRef(null);
  const sleepTimerRef = useRef(null);

  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState("normal"); // "normal" | "hop" | "wink" | "dizzy" | "sleepy" | "startled"
  const [tipIndex, setTipIndex] = useState(0);
  const [showTip, setShowTip] = useState(false);

  const firstName = user?.displayName
    ? user.displayName.trim().split(/\s+/)[0]
    : null;

  const funnyLines =
    variant === "teacher"
      ? [
          "98% love live clarity! 💡",
          "Notes & materials stay synced 📚",
          "Verified mentors, real results 🎓",
          "Whooo's gonna ace this? YOU! 🦉",
        ]
      : variant === "explorer"
      ? [
          "Pick a free or live session! 🎟️",
          "Not sure? Get free guidance ✨",
          "Every booking unlocks Study Pass 🚀",
          "Poke me for a study tip! 🦉",
        ]
      : variant === "celebrate"
      ? [
          "Your A+ journey starts here! 🎓🎉",
          "Join 25k+ happy learners! ⭐",
          "Book your first session today 🚀",
          "Let's celebrate your next win! 🥳",
        ]
      : variant === "support"
      ? [
          "Need help? Owl be right there! 🦉💬",
          "No silly questions, only smart owls ✨",
          "Click me if you need a smile 😄",
        ]
      : variant === "auth"
      ? [
          "Forgot password? I forget my glasses too 🤓",
          "Welcome back, genius! ✨",
          "Your secrets are safe with me 🔐🦉",
        ]
      : firstName
      ? [
          `Hi ${firstName}! Ready to learn? 👋`,
          "Explore live sessions today! 🚀",
          `Coffee + StudyHive = A+, ${firstName}! ☕`,
          "1,200+ verified tutors waiting ✨",
        ]
      : [
          "Hi! Ready to find your tutor? 👋",
          "Explore live sessions today! 🚀",
          "1,200+ verified tutors waiting ✨",
          "Poke me 3 times... I dare you 😜",
        ];

  const dizzyLines = [
    "Whoa! Stop poking me! 😵‍💫",
    "Hey! That tickles!! 🪶😂",
    "I'm an owl, not a button! 🦉💫",
  ];

  // Live cursor eye-tracking + sleepy idle timer (15s without mouse movement)
  useEffect(() => {
    const resetSleepTimer = () => {
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
      setMood((prev) => {
        if (prev === "sleepy") {
          setShowTip(true);
          setTimeout(() => {
            setMood("normal");
            setShowTip(false);
          }, 2200);
          return "startled";
        }
        return prev;
      });
      sleepTimerRef.current = setTimeout(() => {
        setMood((prev) => (prev === "normal" ? "sleepy" : prev));
      }, 15000);
    };

    const handleMouseMove = (e) => {
      resetSleepTimer();
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 3.2;
      const scale = Math.min(dist / 260, 1);
      setGaze({
        x: (dx / dist) * maxOffset * scale,
        y: (dy / dist) * maxOffset * scale,
      });
    };

    resetSleepTimer();
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    };
  }, []);

  const pupilX =
    lookDirection === "left" ? -3.4 : lookDirection === "right" ? 3.4 : gaze.x;
  const pupilY = lookDirection ? -0.8 : gaze.y;
  const headTilt = coverEyes
    ? 0
    : mood === "dizzy"
    ? 12
    : mood === "sleepy"
    ? -10
    : lookDirection === "left"
    ? -6
    : lookDirection === "right"
    ? 6
    : gaze.x * 1.1;

  const handleClick = () => {
    pokeCountRef.current += 1;
    if (pokeResetRef.current) clearTimeout(pokeResetRef.current);
    pokeResetRef.current = setTimeout(() => {
      pokeCountRef.current = 0;
    }, 1800);

    setTipIndex((prev) => prev + 1);
    setShowTip(true);

    if (pokeCountRef.current >= 3) {
      // Hilarious dizzy / tickled reaction!
      setMood("dizzy");
      pokeCountRef.current = 0;
      setTimeout(() => setMood("normal"), 2400);
      setTimeout(() => setShowTip(false), 2800);
      return;
    }

    // Alternate between playful hop and cheeky wink
    const nextMood = pokeCountRef.current % 2 === 0 ? "wink" : "hop";
    setMood(nextMood);
    setTimeout(() => setMood("normal"), 900);
    setTimeout(() => setShowTip(false), 3200);
  };

  const isTeacher = variant === "teacher";
  const isExplorer = variant === "explorer";
  const isCelebrate = variant === "celebrate";
  const isDizzy = mood === "dizzy";
  const isSleepy = mood === "sleepy";
  const isWink = mood === "wink";
  const isHopping = mood === "hop";
  const isStartled = mood === "startled";

  const bubbleText = coverEyes
    ? "Eyes closed! Not peeking 🙈🔐"
    : isDizzy
    ? dizzyLines[tipIndex % dizzyLines.length]
    : isStartled
    ? "Wha— I wasn't sleeping! 👀☕"
    : isSleepy
    ? "Zzz... dreaming of A+... 😴"
    : lookDirection === "left"
    ? "Students love live clarity! ✨"
    : lookDirection === "right"
    ? "Materials & notes synced! 📚"
    : excited
    ? isCelebrate
      ? "Woohoo! Let's get started! 🎉🚀"
      : isExplorer
      ? "Let's find your perfect course! 🎟️"
      : "Let's go! Pick a session 🚀"
    : funnyLines[tipIndex % funnyLines.length];

  const isBubbleVisible =
    showIdleBubble ||
    showTip ||
    excited ||
    Boolean(lookDirection) ||
    coverEyes ||
    isDizzy ||
    isStartled;

  return (
    <div
      className="relative inline-flex flex-col items-center select-none group cursor-pointer"
      onClick={handleClick}
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => {
        if (!isDizzy && !isStartled) setShowTip(false);
      }}
      role="button"
      tabIndex={0}
      aria-label="Funny Interactive StudyHive Owl Mascot — click to poke!"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Dynamic Funny Speech Pill */}
      {isBubbleVisible && (
        <div className="animate-bubble-pop pointer-events-none absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 z-30 w-max max-w-[215px] sm:max-w-[240px] text-center whitespace-normal leading-snug rounded-2xl bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_12px_28px_-8px_rgba(12,23,59,0.28)] px-3.5 py-2 text-[11.5px] font-extrabold text-[#0C173B]">
          {bubbleText}
          <span
            aria-hidden="true"
            className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#FDFBF9] border-r border-b border-[#EAE2D8]"
          />
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox="0 0 136 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} overflow-visible transition-transform duration-300 ${
          isDizzy
            ? "animate-owl-wiggle-funny"
            : isHopping || isStartled
            ? "animate-owl-hop"
            : excited
            ? "-translate-y-1.5 scale-105"
            : isCelebrate && !isSleepy
            ? "animate-owl-cheer-bounce"
            : isExplorer && !isSleepy
            ? "animate-owl-curious"
            : "group-hover:scale-105"
        }`}
      >
        {/* Sleepy Floating "Zzz" */}
        {isSleepy && (
          <g className="animate-zzz-float">
            <text
              x="94"
              y="32"
              fill="#FFC93C"
              fontSize="13"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
            >
              Z
            </text>
            <text
              x="105"
              y="22"
              fill="#FDE68A"
              fontSize="10"
              fontWeight="900"
              fontFamily="system-ui, sans-serif"
            >
              z
            </text>
          </g>
        )}

        {/* Dizzy Cartoon Stars Spinning Above Head */}
        {isDizzy && (
          <g className="animate-sparkle-float">
            <path
              d="M36 12L38 17L43 19L38 21L36 26L34 21L29 19L34 17L36 12Z"
              fill="#FFC93C"
            />
            <path
              d="M96 10L98 15L103 17L98 19L96 24L94 19L89 17L94 15L96 10Z"
              fill="#FF8A65"
            />
            <circle cx="66" cy="9" r="3" fill="#3B7BF8" />
          </g>
        )}

        {/* Ambient Sparkles & Celebration Confetti */}
        {!isSleepy && (
          <g className={isCelebrate ? "animate-confetti-pop" : "animate-sparkle-float"}>
            <path
              d="M16 38L18.5 43.8L24.3 46.3L18.5 48.8L16 54.6L13.5 48.8L7.7 46.3L13.5 43.8L16 38Z"
              fill="#FFC93C"
            />
            <circle cx="112" cy="36" r="2.8" fill="#FFC93C" opacity="0.9" />
            {isCelebrate && (
              <>
                <rect x="23" y="20" width="6" height="6" rx="1.5" transform="rotate(24 23 20)" fill="#3B7BF8" />
                <circle cx="106" cy="20" r="3.4" fill="#FF7043" />
                <path
                  d="M114 48L116 52L120 54L116 56L114 60L112 56L108 54L112 52L114 48Z"
                  fill="#34D399"
                />
              </>
            )}
          </g>
        )}

        {/* Ground Soft Shadow */}
        <ellipse
          cx="65"
          cy="124"
          rx={isHopping || isStartled ? "20" : "28"}
          ry="5"
          fill="#0C173B"
          fillOpacity="0.18"
          style={{ transition: "all 0.25s ease" }}
        />

        {/* Breathing Torso + Feet */}
        <g className="animate-owl-breathe" style={{ transformOrigin: "65px 95px" }}>
          <ellipse cx="65" cy="84" rx="33" ry="33" fill="#F79806" />
          <ellipse cx="65" cy="94" rx="22" ry="19" fill="#FEF1CF" />
          <path
            d="M55 92C57 94.5 60 94.5 62 92M68 92C70 94.5 73 94.5 75 92M61.5 100C63.5 102.5 66.5 102.5 68.5 100"
            stroke="#E5B663"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          <ellipse cx="53" cy="117" rx="7.5" ry="4.5" fill="#EA7B00" />
          <ellipse cx="77" cy="117" rx="7.5" ry="4.5" fill="#EA7B00" />
        </g>

        {/* Rigged Head Group */}
        <g
          style={{
            transformOrigin: "65px 68px",
            transition: "transform 0.22s ease-out",
            transform: `rotate(${headTilt}deg)`,
          }}
        >
          {/* Face */}
          <path
            d="M65 56C58 49 41 50 40 66C39 79 51 84 65 83C79 84 91 79 90 66C89 50 72 49 65 56Z"
            fill="#FEF1CF"
          />

          {/* Extra Rosy Cheeks when dizzy/giggling */}
          <ellipse
            cx="44"
            cy="74"
            rx={isDizzy || isWink ? "5.6" : "4.5"}
            ry={isDizzy || isWink ? "3.2" : "2.6"}
            fill="#FF7043"
            fillOpacity={isDizzy || isWink ? "0.68" : "0.45"}
          />
          <ellipse
            cx="86"
            cy="74"
            rx={isDizzy || isWink ? "5.6" : "4.5"}
            ry={isDizzy || isWink ? "3.2" : "2.6"}
            fill="#FF7043"
            fillOpacity={isDizzy || isWink ? "0.68" : "0.45"}
          />

          {/* Eyes — Expressive Mood Switching (completely hidden when coverEyes=true) */}
          {!coverEyes && (
            <>
              <circle cx="53" cy="66" r="8.5" fill="#FFFFFF" />
              <circle cx="77" cy="66" r="8.5" fill="#FFFFFF" />

              {isDizzy ? (
                /* Hilarious Spiral / X-Swirl Dizzy Eyes */
                <g stroke="#0C173B" strokeWidth="2.2" strokeLinecap="round" fill="none">
                  <path d="M49 62L57 70M57 62L49 70" />
                  <path d="M73 62L81 70M81 62L73 70" />
                </g>
              ) : isSleepy ? (
                /* Closed Sleepy Eyelids */
                <g stroke="#0C173B" strokeWidth="2.4" strokeLinecap="round" fill="none">
                  <path d="M46.5 67C49 70 57 70 59.5 67" />
                  <path d="M70.5 67C73 70 81 70 83.5 67" />
                </g>
              ) : isWink ? (
                /* Cheeky Left Eye Open + Right Eye Wink! */
                <g>
                  <circle cx="53" cy="66" r="4.8" fill="#0C173B" />
                  <circle cx="51.4" cy="64.2" r="1.7" fill="#FFFFFF" />
                  <path
                    d="M71 67C73.5 63.5 80.5 63.5 83 67"
                    stroke="#0C173B"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              ) : (
                /* Live Cursor-Tracking Blinking Pupils */
                <g className="animate-owl-blink">
                  <g
                    style={{
                      transition: "transform 0.12s ease-out",
                      transform: `translate(${pupilX}px, ${pupilY}px)`,
                    }}
                  >
                    <circle
                      cx="53"
                      cy="66"
                      r={isStartled ? "3.4" : "4.8"}
                      fill="#0C173B"
                    />
                    <circle cx="51.4" cy="64.2" r="1.7" fill="#FFFFFF" />
                    <circle
                      cx="77"
                      cy="66"
                      r={isStartled ? "3.4" : "4.8"}
                      fill="#0C173B"
                    />
                    <circle cx="75.4" cy="64.2" r="1.7" fill="#FFFFFF" />
                  </g>
                </g>
              )}
            </>
          )}

          {/* Professor Round Glasses for teacher variant */}
          {isTeacher && !coverEyes && (
            <g stroke="#0C173B" strokeWidth="1.7" fill="#FFFFFF" fillOpacity="0.12">
              <circle cx="53" cy="66" r="9.6" />
              <circle cx="77" cy="66" r="9.6" />
              <path d="M62.6 66H67.4" fill="none" />
            </g>
          )}

          {/* Expressive Beak (Open "O" mouth when startled/dizzy, cute smile normally!) */}
          <path
            d="M60 72.5C60 70.4 62.2 69 65 69C67.8 69 70 70.4 70 72.5C70 76 66.5 79.2 65 79.2C63.5 79.2 60 76 60 72.5Z"
            fill="#F58200"
          />
          {isDizzy || isStartled ? (
            <circle cx="65" cy="74.2" r="2.3" fill="#0C173B" />
          ) : (
            <path
              d="M62.2 73.2C63.4 75.2 66.6 75.2 67.8 73.2"
              stroke="#0C173B"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          )}

          {/* Graduation Cap — Pops up & wobbles when poked/dizzy! */}
          <g
            className={isDizzy || isStartled ? "animate-owl-cap-pop" : ""}
            transform={isDizzy || isStartled ? undefined : "rotate(-7 65 40)"}
          >
            <path
              d="M44 42C51 37.5 79 37.5 86 42V52C79 56.5 51 56.5 44 52V42Z"
              fill="#1D4ED8"
            />
            <path d="M65 19L103 33L65 47L27 33L65 19Z" fill="#3B7BF8" />
            <circle cx="65" cy="33" r="3" fill="#FFC93C" />
            <g
              className="animate-tassel-swing"
              style={{ transformOrigin: "33px 35px" }}
            >
              <path
                d="M33 35V53"
                stroke="#FFC93C"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path d="M29.2 52L33 60L36.8 52H29.2Z" fill="#F79806" />
            </g>
          </g>
        </g>

        {/* Left Wing — rendered AFTER head so it cleanly covers the left eye when coverEyes=true */}
        <g
          className={
            coverEyes ||
            lookDirection === "left" ||
            excited ||
            isHopping ||
            isDizzy ||
            isStartled
              ? ""
              : isCelebrate && !isSleepy
              ? "animate-owl-cheer-wing-left"
              : "animate-owl-wing-left"
          }
          style={{
            transformOrigin: coverEyes ? "28px 84px" : "36px 80px",
            transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: coverEyes
              ? "translate(23px, -18px) rotate(-26deg) scale(1.12, 1.04)"
              : isDizzy || isStartled
              ? "rotate(54deg) translate(-4px, -12px)"
              : lookDirection === "left"
              ? "rotate(46deg) translate(-3px, -8px)"
              : excited || isHopping
              ? "rotate(38deg) translate(-2px, -6px)"
              : undefined,
          }}
        >
          <ellipse
            cx="28"
            cy="84"
            rx="11"
            ry="17"
            transform="rotate(24 28 84)"
            fill="#E68600"
          />
        </g>

        {/* Right Wing — rendered AFTER head so it cleanly covers the right eye when coverEyes=true */}
        <g
          className={
            coverEyes ||
            lookDirection === "right" ||
            excited ||
            isHopping ||
            isDizzy ||
            isStartled ||
            isSleepy
              ? ""
              : isCelebrate
              ? "animate-owl-cheer-wing-right"
              : isExplorer
              ? "animate-owl-ticket-wave"
              : isTeacher
              ? "animate-owl-teach-point"
              : "animate-owl-wave"
          }
          style={{
            transformOrigin: coverEyes ? "100px 77px" : "92px 76px",
            transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: coverEyes
              ? "translate(-21px, -11px) rotate(26deg) scale(1.12, 1.04)"
              : isDizzy || isStartled
              ? "rotate(-48deg) translate(4px, -12px)"
              : lookDirection === "right"
              ? "rotate(-34deg) translate(4px, -6px)"
              : excited || isHopping
              ? "rotate(-28deg) translate(2px, -8px)"
              : undefined,
          }}
        >
          <ellipse
            cx="100"
            cy="77"
            rx="11"
            ry="17"
            transform="rotate(-34 100 77)"
            fill="#E68600"
          />
          {isTeacher && !coverEyes && (
            <g>
              <line
                x1="104"
                y1="69"
                x2="124"
                y2="46"
                stroke="#FFFDF8"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="124" cy="46" r="2.8" fill="#FFC93C" />
            </g>
          )}
          {isExplorer && !coverEyes && (
            /* Mini Study Pass Ticket held proudly in right wing */
            <g transform="translate(97, 46) rotate(14)">
              <rect
                x="0"
                y="0"
                width="26"
                height="16"
                rx="4"
                fill="#3B7BF8"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <circle cx="0" cy="8" r="2.6" fill="#FDFBF9" />
              <circle cx="26" cy="8" r="2.6" fill="#FDFBF9" />
              <line x1="7" y1="6" x2="19" y2="6" stroke="#FFC93C" strokeWidth="2" strokeLinecap="round" />
              <line x1="7" y1="10.5" x2="15" y2="10.5" stroke="#DBEAFE" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default RiveOwlMascot;
