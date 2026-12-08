"use client";

import { ArrowUp, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#041046] text-[#B8C7E8] relative overflow-hidden">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-10 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5 md:pr-8 md:border-r md:border-white/10">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="/studyHive-logo.svg"
                alt="StudyHive Logo"
                className="w-11 h-11 object-contain transition-transform duration-300 group-hover:-rotate-3"
              />
              <span className="font-display text-2xl font-extrabold tracking-tight leading-none">
                <span className="text-white">Study</span>
                <span className="text-[#FFC93C]">Hive</span>
              </span>
            </Link>

            <p className="text-sm text-[#A8B9DF] leading-relaxed max-w-sm">
              A collaborative tutoring and study session platform where learning
              adapts to every student — combining live mentorship, shared
              materials, and personal notes.
            </p>

            <div className="space-y-3 text-sm text-white/90 pt-1">
              <p className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#102975] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span>support@studyhive.com</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#102975] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <span>Online · Global Learning Community</span>
              </p>
            </div>

            {/* Clean Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { icon: FaFacebookF, label: "Facebook" },
                { icon: FaInstagram, label: "Instagram" },
                { icon: FaLinkedinIn, label: "LinkedIn" },
                { icon: FaYoutube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-honey-500 text-white hover:text-[#0C173B] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform & Explore side-by-side on mobile, seamless grid columns on desktop */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            {/* Platform */}
            <div className="md:col-span-2 space-y-4 md:pl-2">
            <div>
              <h4 className="font-display text-base font-bold text-white tracking-wide">
                Platform
              </h4>
              <span className="block w-7 h-[2.5px] rounded-full bg-honey-500 mt-1.5" />
            </div>
            <ul className="divide-y divide-white/[0.07] text-sm">
              <li className="py-2 first:pt-0">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li className="py-2">
                <Link
                  href="/course"
                  className="hover:text-white transition-colors"
                >
                  Courses
                </Link>
              </li>
              <li className="py-2">
                <Link
                  href="/tutor"
                  className="hover:text-white transition-colors"
                >
                  Tutors
                </Link>
              </li>
              <li className="py-2">
                <Link
                  href="/support"
                  className="hover:text-white transition-colors"
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <h4 className="font-display text-base font-bold text-white tracking-wide">
                Explore
              </h4>
              <span className="block w-7 h-[2.5px] rounded-full bg-honey-500 mt-1.5" />
            </div>
            <ul className="divide-y divide-white/[0.07] text-sm">
              <li className="py-2 first:pt-0">
                <a
                  href="#why-studyhive"
                  className="hover:text-white transition-colors"
                >
                  Why StudyHive
                </a>
              </li>
              <li className="py-2">
                <a
                  href="#how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li className="py-2">
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          </div>

          {/* Account */}
          <div className="md:col-span-3 space-y-4">
            <div>
              <h4 className="font-display text-base font-bold text-white tracking-wide">
                Get Started
              </h4>
              <span className="block w-7 h-[2.5px] rounded-full bg-honey-500 mt-1.5" />
            </div>
            <ul className="divide-y divide-white/[0.07] text-sm">
              <li className="py-2 first:pt-0">
                <Link
                  href="/register"
                  className="hover:text-white transition-colors"
                >
                  Join as a Student
                </Link>
              </li>
              <li className="py-2">
                <Link
                  href="/register"
                  className="hover:text-white transition-colors"
                >
                  Become a Tutor
                </Link>
              </li>
              <li className="py-2">
                <Link
                  href="/login"
                  className="hover:text-white transition-colors"
                >
                  Log in to Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top with Golden Dot Separators */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#91A4CE]">
          <p>© {new Date().getFullYear()} StudyHive. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/support" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="w-1 h-1 rounded-full bg-honey-500" />
            <Link href="/support" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="w-1 h-1 rounded-full bg-honey-500" />
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-honey-400 font-medium transition-colors"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
