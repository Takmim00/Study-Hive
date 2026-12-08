"use client";

import { useState } from "react";

const getInitials = (name, email) => {
  const source = (name || "").trim();
  if (source) {
    const parts = source.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return source.slice(0, 2).toUpperCase();
  }
  const mail = (email || "").trim();
  if (mail) {
    return mail[0].toUpperCase();
  }
  return "U";
};

/**
 * Displays the user's photo if available and valid; otherwise displays
 * a crisp StudyHive initials badge with no external fallback requests.
 */
const UserAvatar = ({
  src,
  name,
  email,
  sizeClass = "w-8 h-8",
  textClass = "text-xs",
  className = "",
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasValidPhoto =
    typeof src === "string" &&
    src.trim().length > 0 &&
    !src.includes("dicebear.com") &&
    !imgFailed;

  const initials = getInitials(name, email);

  if (hasValidPhoto) {
    return (
      <img
        src={src}
        alt={name || email || "User"}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover shrink-0 ${className}`}
      />
    );
  }

  return (
    <span
      aria-label={name || email || "User"}
      className={`${sizeClass} ${textClass} rounded-full shrink-0 inline-flex items-center justify-center font-display font-extrabold tracking-tight text-white bg-gradient-to-br from-[#3B7BF8] via-[#2563EB] to-[#0842B4] shadow-inner select-none ${className}`}
    >
      {initials}
    </span>
  );
};

export default UserAvatar;
