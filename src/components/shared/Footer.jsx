"use client";

import { ArrowUp, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import logo from "../../assets/studyHive.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy text-royal-100/80 relative overflow-hidden">
      {/* Subtle top hairline shimmer */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-royal-400/35 to-transparent" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center p-1.5">
                <img
                  src={logo?.src || "/studyHive.png"}
                  alt="StudyHive"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                StudyHive
              </span>
            </Link>

            <p className="text-sm text-royal-100/70 leading-relaxed max-w-sm">
              A collaborative tutoring and study session platform where learning
              adapts to every student—combining live mentorship, shared
              materials, and personal notes.
            </p>

            <div className="space-y-2 text-xs text-royal-100/75">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-honey-400 shrink-0" />
                support@studyhive.com
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-honey-400 shrink-0" />
                Online · Global Learning Community
              </p>
            </div>

            {/* Clean Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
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
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-honey-400 text-white hover:text-ink flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/course"
                  className="hover:text-white transition-colors"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/tutor"
                  className="hover:text-white transition-colors"
                >
                  Tutors
                </Link>
              </li>
              <li>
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
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#why-studyhive"
                  className="hover:text-white transition-colors"
                >
                  Why StudyHive
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Get Started
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/register"
                  className="hover:text-white transition-colors"
                >
                  Join as a Student
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-white transition-colors"
                >
                  Become a Tutor
                </Link>
              </li>
              <li>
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

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-royal-100/60">
          <p>© {new Date().getFullYear()} StudyHive. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/support" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/support" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-royal-100/80 hover:text-honey-400 font-medium transition-colors"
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
