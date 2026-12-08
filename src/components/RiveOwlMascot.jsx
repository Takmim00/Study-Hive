"use client";

import { useEffect, useRef, useState } from "react";
import useAuth from "../hook/useAuth";

/**
 * Rive-style interactive rigged StudyHive Owl Mascot:
 * - Real-time mouse/cursor eye tracking (pupils & subtle head tilt follow pointer)
 * - Independent animated wings (wave, teach/point with chalk stick, celebrate hop)
 * - Section-aware pose overrides (`lookDirection`: 'left' | 'right' | null)
 * - Natural periodic blinking, breathing torso, swinging graduation tassel, and click reactions
 */
const RiveOwlMascot = ({
  variant = "hero", // "hero" | "teacher" | "support" | "auth"
  lookDirection = null, // "left" | "right" | null (overrides eye gaze when hovering nearby cards/notes)
  excited = false, // triggers cheerful wing-flap + sparkle when user hovers section CTA
  coverEyes = false, // lifts both wings over eyes for password privacy!
  className = "w-[120px] h-auto",
}) => {
  const { user } = useAuth();
  const svgRef = useRef(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [isHopping, setIsHopping] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [showTip, setShowTip] = useState(false);

  const firstName = user?.displayName
    ? user.displayName.trim().split(/\s+/)[0]
    : null;

  const tips =
    variant === "teacher"
      ? [
          "98% love live sessions! 💡",
          "Materials + Notes = A+ 🎓",
          "Hover the sticky notes! ✨",
          "Scroll down to book! 👇",
        ]
      : firstName
      ? [
          `Hi ${firstName}! Ready to study? 👋`,
          "Click Explore Sessions! 🚀",
          "Verified tutors waiting! 🎓",
        ]
      : [
          "Hi there! Welcome to StudyHive 👋",
          "Explore open sessions! 🚀",
          "Learn with verified tutors 🎓",
        ];

  // Smooth cursor eye-tracking (like a Rive pointer-follow state machine)
  useEffect(() => {
    const handleMouseMove = (e) => {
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

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Compute effective pupil & head offset (sticky-note hover overrides cursor gaze)
  const pupilX =
    lookDirection === "left" ? -3.4 : lookDirection === "right" ? 3.4 : gaze.x;
  const pupilY = lookDirection ? -0.8 : gaze.y;
  const headTilt =
    lookDirection === "left"
      ? -6
      : lookDirection === "right"
      ? 6
      : gaze.x * 1.1;

  const handleClick = () => {
    setIsHopping(true);
    setTipIndex((prev) => (prev + 1) % tips.length);
    setShowTip(true);
    setTimeout(() => setIsHopping(false), 620);
    setTimeout(() => setShowTip(false), 3200);
  };

  const isTeacher = variant === "teacher";

  return (
    <div
      className="relative inline-flex flex-col items-center select-none group cursor-pointer"
      onClick={handleClick}
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
      role="button"
      tabIndex={0}
      aria-label="Interactive StudyHive Owl Mascot"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Dynamic Section-Aware Speech Pill */}
      {(showTip || excited || lookDirection || coverEyes) && (
        <div className="animate-bubble-pop pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap z-30 rounded-full bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_12px_28px_-8px_rgba(12,23,59,0.28)] px-3.5 py-1.5 text-[11.5px] font-extrabold text-[#0C173B]">
          {coverEyes
            ? "Not peeking! 🙈"
            : lookDirection === "left"
            ? "Students love live clarity! ✨"
            : lookDirection === "right"
            ? "Materials & notes synced! 📚"
            : excited
            ? "Let's go! Pick a session 🚀"
            : variant === "support"
            ? "Need help? We're right here! 💬"
            : variant === "auth"
            ? "Welcome to StudyHive! 🔐"
            : tips[tipIndex]}
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox="0 0 130 134"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} transition-transform duration-300 ${
          isHopping
            ? "animate-owl-hop"
            : excited
            ? "-translate-y-1.5 scale-105"
            : "group-hover:scale-105"
        }`}
      >
        {/* Ambient Sparkles / Teacher Lightbulb */}
        <g className="animate-sparkle-float">
          <path
            d="M16 38L18.5 43.8L24.3 46.3L18.5 48.8L16 54.6L13.5 48.8L7.7 46.3L13.5 43.8L16 38Z"
            fill="#FFC93C"
          />
          <circle cx="112" cy="36" r="2.8" fill="#FFC93C" opacity="0.9" />
          {(isTeacher || isHopping || excited) && (
            <path
              d="M111 17L112.8 21.2L117 23L112.8 24.8L111 29L109.2 24.8L105 23L109.2 21.2L111 17Z"
              fill="#FDE68A"
            />
          )}
        </g>

        {/* Ground Soft Shadow */}
        <ellipse
          cx="65"
          cy="124"
          rx={isHopping ? "20" : "28"}
          ry="5"
          fill="#0C173B"
          fillOpacity="0.18"
          style={{ transition: "all 0.25s ease" }}
        />

        {/* Breathing Torso + Feet */}
        <g className="animate-owl-breathe" style={{ transformOrigin: "65px 95px" }}>
          {/* Chubby Golden Body */}
          <ellipse cx="65" cy="84" rx="33" ry="33" fill="#F79806" />
          {/* Subtle Warm Wing/Belly Shading */}
          <ellipse cx="65" cy="94" rx="22" ry="19" fill="#FEF1CF" />
          {/* Cute Belly Feather Scallops */}
          <path
            d="M55 92C57 94.5 60 94.5 62 92M68 92C70 94.5 73 94.5 75 92M61.5 100C63.5 102.5 66.5 102.5 68.5 100"
            stroke="#E5B663"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Cute Feet */}
          <ellipse cx="53" cy="117" rx="7.5" ry="4.5" fill="#EA7B00" />
          <ellipse cx="77" cy="117" rx="7.5" ry="4.5" fill="#EA7B00" />
        </g>

        {/* Left Wing — raises over left eye when coverEyes=true, points left, or cheers */}
        <g
          className={
            coverEyes || lookDirection === "left" || excited || isHopping
              ? ""
              : "animate-owl-wing-left"
          }
          style={{
            transformOrigin: "36px 80px",
            transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: coverEyes
              ? "translate(16px, -18px) rotate(-52deg)"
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

        {/* Right Wing — covers right eye when coverEyes=true, waves in Hero, or holds Chalk Pointer Stick in Teacher mode */}
        <g
          className={
            coverEyes || lookDirection === "right" || excited || isHopping
              ? ""
              : isTeacher
              ? "animate-owl-teach-point"
              : "animate-owl-wave"
          }
          style={{
            transformOrigin: "92px 76px",
            transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transform: coverEyes
              ? "translate(-16px, -14px) rotate(54deg)"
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
          {/* Teacher Chalk / Wooden Pointer Stick in 2nd Section */}
          {isTeacher && (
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
        </g>

        {/* Rigged Head Group (Subtle cursor-follow tilt + face + tracking eyes + graduation cap) */}
        <g
          style={{
            transformOrigin: "65px 68px",
            transition: "transform 0.22s ease-out",
            transform: `rotate(${headTilt}deg)`,
          }}
        >
          {/* Warm Cream Heart-Shaped Face */}
          <path
            d="M65 56C58 49 41 50 40 66C39 79 51 84 65 83C79 84 91 79 90 66C89 50 72 49 65 56Z"
            fill="#FEF1CF"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="44" cy="74" rx="4.5" ry="2.6" fill="#FF8A65" fillOpacity="0.48" />
          <ellipse cx="86" cy="74" rx="4.5" ry="2.6" fill="#FF8A65" fillOpacity="0.48" />

          {/* Expressive White Eye Sockets */}
          <circle cx="53" cy="66" r="8.5" fill="#FFFFFF" />
          <circle cx="77" cy="66" r="8.5" fill="#FFFFFF" />

          {/* Live Cursor-Tracking Blinking Pupils */}
          <g className={coverEyes ? "opacity-25" : "animate-owl-blink"}>
            <g
              style={{
                transition: "transform 0.12s ease-out",
                transform: `translate(${pupilX}px, ${pupilY}px)`,
              }}
            >
              <circle cx="53" cy="66" r="4.8" fill="#0C173B" />
              <circle cx="51.4" cy="64.2" r="1.7" fill="#FFFFFF" />
              <circle cx="77" cy="66" r="4.8" fill="#0C173B" />
              <circle cx="75.4" cy="64.2" r="1.7" fill="#FFFFFF" />
            </g>
          </g>

          {/* Cute Smiling Beak */}
          <path
            d="M60 72.5C60 70.4 62.2 69 65 69C67.8 69 70 70.4 70 72.5C70 76 66.5 79.2 65 79.2C63.5 79.2 60 76 60 72.5Z"
            fill="#F58200"
          />
          <path
            d="M62.2 73.2C63.4 75.2 66.6 75.2 67.8 73.2"
            stroke="#0C173B"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* Royal-Blue Graduation Cap with Swinging Golden Tassel */}
          <g transform="rotate(-7 65 40)">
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
      </svg>
    </div>
  );
};

export default RiveOwlMascot;
