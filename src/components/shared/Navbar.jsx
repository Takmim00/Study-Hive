"use client";

import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useEffect, useRef, useState } from "react";
import useRole from "../../hook/useRole";
import { AuthContext } from "../../provider/AuthProvider";
import UserAvatar from "./UserAvatar";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/course" },
  { label: "Tutors", href: "/tutor" },
  { label: "Support", href: "/support" },
];

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [role, isLoading] = useRole();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogOut = () => {
    setProfileOpen(false);
    setMobileOpen(false);
    logOut().catch((err) => console.error(err));
  };

  const dashboardHref =
    role === "admin"
      ? "/dashboard/adminDashboard"
      : role === "tutor"
      ? "/dashboard/tutorDashboard"
      : "/dashboard/studentDashboard";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? "bg-[#FBF7F4]/80 backdrop-blur-lg border-b border-[#EAE2D8]/60 shadow-[0_6px_24px_-12px_rgba(12,23,59,0.1)]"
          : "bg-[#FBF7F4] border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[60px] md:h-[76px] flex items-center justify-between gap-4 md:gap-6">
        {/* Left: Brand with Custom StudyHive Logo & Non-Blue Two-Tone Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2 md:gap-2.5 shrink-0 transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src="/studyHive-logo.svg"
            alt="StudyHive Logo"
            className="w-8 h-8 md:w-10 md:h-10 object-contain drop-shadow-[0_4px_10px_rgba(247,152,6,0.22)] transition-transform duration-300 group-hover:-rotate-3"
          />
          <span className="font-display text-[20px] md:text-[23px] font-extrabold tracking-tight leading-none">
            <span className="text-[#0C173B]">Study</span>
            <span className="text-honey-500">Hive</span>
          </span>
        </Link>

        {/* Center: Larger Animated Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative px-4 py-2 rounded-full text-[15.5px] lg:text-[16px] font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                  isActive
                    ? "text-[#0C173B] bg-[#FDF0DC]/90"
                    : "text-[#3A4664] hover:text-[#0C173B] hover:bg-[#FDF0DC]/55"
                }`}
              >
                <span>{item.label}</span>
                {/* Smooth Animated Bottom Pill Indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -translate-x-1/2 bottom-1 h-[3px] rounded-full bg-honey-500 transition-all duration-300 ease-out ${
                    isActive
                      ? "w-6 opacity-100"
                      : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Auth / CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white border border-line hover:border-royal-500/40 shadow-soft transition-colors"
              >
                <UserAvatar
                  src={user?.photoURL}
                  name={user?.displayName}
                  email={user?.email}
                  sizeClass="w-7 h-7"
                  textClass="text-[11px]"
                />
                <span className="text-sm font-semibold text-ink max-w-[120px] truncate">
                  {user?.displayName || "Account"}
                </span>
                <ChevronDown className="w-4 h-4 text-ink-muted" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-line shadow-card p-2">
                  <div className="px-3 py-2.5 border-b border-line/70">
                    <p className="text-sm font-bold text-ink truncate">
                      {user?.displayName || "User"}
                    </p>
                    <p className="text-xs text-ink-muted truncate">
                      {user?.email}
                    </p>
                  </div>
                  <div className="pt-1.5 space-y-0.5">
                    {!isLoading && (
                      <Link
                        href={dashboardHref}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-ink-secondary hover:text-royal-700 hover:bg-royal-50 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-royal-600" />
                        Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogOut}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-semibold text-ink-secondary hover:text-ink transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-semibold transition-colors shadow-soft"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-xl bg-white border border-line text-ink"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#EAE2D8]/70 bg-[#FDFBF9]/85 backdrop-blur-xl px-5 py-4 space-y-3 shadow-card animate-fade-up">
          {user && (
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-cream/80 border border-[#EAE2D8]">
              <UserAvatar
                src={user?.photoURL}
                name={user?.displayName}
                email={user?.email}
                sizeClass="w-9 h-9"
                textClass="text-xs"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#0C173B] truncate">
                  {user?.displayName || "StudyHive Member"}
                </p>
                <p className="text-xs text-[#6B7A99] truncate">{user?.email}</p>
              </div>
            </div>
          )}
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? "bg-royal-50 text-royal-700 font-semibold"
                      : "text-ink-secondary hover:bg-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-3 border-t border-line flex flex-col gap-2">
            {user ? (
              <>
                {!isLoading && (
                  <Link
                    href={dashboardHref}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-royal-50 text-royal-700 text-sm font-semibold"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogOut}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-red-200 text-red-600 text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 rounded-full border border-line text-sm font-semibold text-ink"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 rounded-full bg-royal-600 text-white text-sm font-semibold"
                >
                  Start Free Trial
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
