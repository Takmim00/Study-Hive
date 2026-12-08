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
import logo from "../../assets/studyHive.png";
import useRole from "../../hook/useRole";
import { AuthContext } from "../../provider/AuthProvider";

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
  const dropdownRef = useRef(null);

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
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-6">
        {/* Left: Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={logo?.src || "/studyHive.png"}
            alt="StudyHive"
            className="w-9 h-9 rounded-xl object-contain"
          />
          <span className="font-display text-xl font-extrabold tracking-tight text-royal-700">
            StudyHive
          </span>
        </Link>

        {/* Center: Clean Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-royal-600 font-semibold"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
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
                <img
                  src={
                    user?.photoURL ||
                    "https://api.dicebear.com/7.x/initials/svg?seed=" +
                      encodeURIComponent(user?.displayName || "User")
                  }
                  alt={user?.displayName || "User"}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full object-cover"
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
        <div className="md:hidden border-t border-line bg-white px-5 py-4 space-y-3">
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
