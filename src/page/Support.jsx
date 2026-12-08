"use client";

import {
  AlertCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import RiveOwlMascot from "../components/RiveOwlMascot";

const supportItems = [
  {
    title: "Articles & Guides",
    description:
      "Learn how to book sessions, access tutor-shared materials, and get the most out of your StudyHive dashboard.",
    icon: FileText,
    iconTint: "bg-royal-50 text-royal-600",
    accentBar: "bg-royal-600",
    buttonText: "Browse FAQ",
    href: "/#faq",
  },
  {
    title: "Video Walkthroughs",
    description:
      "Quick visual tutorials covering live sessions, note organization, and tutor onboarding.",
    icon: Video,
    iconTint: "bg-[#FDF0DC] text-honey-600",
    accentBar: "bg-honey-500",
    extraText: "Coming soon",
    buttonText: "Explore Courses",
    href: "/course",
  },
  {
    title: "Report an Issue",
    description:
      "Spotted a bug or need account assistance? Reach our StudyHive team directly and we will sort it out quickly.",
    email: "support@studyhive.com",
    hours: "Mon – Fri, 9:00 AM – 7:00 PM",
    icon: AlertCircle,
    iconTint: "bg-royal-50 text-royal-600",
    accentBar: "bg-royal-600",
    buttonText: "Email Support",
    href: "mailto:support@studyhive.com",
  },
];

const quickActions = [
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat directly with our student care team",
    status: "Online",
    dotColor: "bg-emerald-500",
  },
  {
    icon: Phone,
    title: "Call Support",
    description: "+1 (555) 123-4567",
    status: "Available",
    dotColor: "bg-royal-600",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "support@studyhive.com",
    status: "24/7",
    dotColor: "bg-honey-500",
  },
];

const popularArticles = [
  "How to find the right tutor for your subject",
  "Booking your first free or paid study session",
  "Accessing tutor-shared materials in your dashboard",
  "Creating and organizing personal study notes",
  "Cancellation and rescheduling policies",
  "How to register and get approved as a StudyHive tutor",
];

const Support = () => {
  const [query, setQuery] = useState("");

  const filteredArticles = popularArticles.filter((article) =>
    article.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-cream min-h-[calc(100vh-76px)]">
      {/* Ocean Royal-Blue Hero Header with Sculpted Bottom Wave */}
      <section className="relative bg-gradient-to-b from-[#0842B4] via-[#063192] to-[#042370] text-white pt-14 pb-24 sm:pt-16 sm:pb-28 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center animate-fade-up">
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl sm:text-3xl text-[#FFC93C] mb-2"
          >
            StudyHive Help Center
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08]">
            How can we help you?
          </h1>
          <p className="text-[15.5px] sm:text-[17px] text-[#DCE9FF] mt-3.5 max-w-xl mx-auto leading-relaxed">
            Find quick answers, guides, and direct support from the StudyHive
            team.
          </p>

          {/* Floating Search Pill */}
          <div className="max-w-2xl mx-auto mt-8 relative">
            <Search className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#7D89A3] w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles, booking steps, or common questions..."
              className="w-full h-14 pl-14 pr-6 rounded-full bg-[#FDFBF9] text-[#0C173B] placeholder:text-[#8C96AA] text-sm sm:text-base shadow-[0_18px_40px_-10px_rgba(2,14,54,0.45)] focus:outline-none focus:ring-2 focus:ring-[#FFC93C]"
            />
          </div>
        </div>

        {/* Smooth Bottom Cream Wave */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            className="w-full h-12 sm:h-16 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0 36C280 86 580 12 880 48C1120 76 1300 28 1440 42V80H0V36Z"
              fill="#FBF7F4"
            />
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
        {/* Quick Contact Channels */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C173B] text-center mb-8">
            Need immediate help?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.title}
                  className="group rounded-[26px] bg-white border border-[#EAE2D8] p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FDF0DC] text-honey-600 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-display text-base font-extrabold text-[#0C173B]">
                        {action.title}
                      </h3>
                      <span
                        className={`w-2 h-2 rounded-full ${action.dotColor}`}
                      />
                      <span className="text-xs font-semibold text-[#6B7A99]">
                        {action.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#475573] truncate">
                      {action.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#9AA6BF] group-hover:text-royal-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Support Categories */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C173B] text-center mb-8">
            Browse by category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {supportItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[28px] bg-white border border-[#EAE2D8] p-7 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl ${item.iconTint} flex items-center justify-center`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    {item.extraText && (
                      <span className="px-3 py-1 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs font-bold">
                        {item.extraText}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
                    {item.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`mt-2 mb-3.5 block w-10 h-[3px] rounded-full ${item.accentBar}`}
                  />

                  <p className="text-sm text-[#475573] leading-relaxed flex-1">
                    {item.description}
                  </p>

                  {item.email && (
                    <div className="mt-4 p-3.5 rounded-2xl bg-cream border border-[#EAE2D8] text-xs space-y-1.5">
                      <p className="flex items-center gap-2 font-bold text-[#0C173B]">
                        <Mail className="w-3.5 h-3.5 text-royal-600" />
                        {item.email}
                      </p>
                      <p className="flex items-center gap-2 text-[#6B7A99]">
                        <Clock className="w-3.5 h-3.5 text-honey-500" />
                        {item.hours}
                      </p>
                    </div>
                  )}

                  <Link
                    href={item.href}
                    className="mt-6 w-full py-3 rounded-full border-[1.5px] border-royal-600 text-royal-600 hover:bg-royal-600 hover:text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
                  >
                    {item.buttonText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Popular Help Articles */}
        <div className="rounded-[32px] bg-white border border-[#EAE2D8] shadow-soft p-7 sm:p-10">
          <h2 className="font-display text-2xl font-extrabold text-[#0C173B] mb-6">
            Popular Help Articles
          </h2>
          {filteredArticles.length === 0 ? (
            <p className="text-sm text-[#6B7A99] py-4">
              No articles matched &ldquo;{query}&rdquo;. Try another keyword.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredArticles.map((article) => (
                <Link
                  key={article}
                  href="/#faq"
                  className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-cream/60 hover:bg-icebg border border-transparent hover:border-[#DCE8FA] transition-all"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[#0C173B] group-hover:text-royal-600">
                    <FileText className="w-4 h-4 text-royal-600 shrink-0" />
                    {article}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#9AA6BF] group-hover:text-royal-600 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Friendly Mascot Strip */}
        <div className="relative rounded-[32px] bg-icebg border border-[#DCE8FA] px-7 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="hidden sm:block shrink-0">
              <RiveOwlMascot
                variant="support"
                className="w-24 h-auto drop-shadow-md"
              />
            </div>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0C173B]">
                Still have questions?
              </h3>
              <p className="text-sm sm:text-base text-[#475573] mt-1">
                Our friendly StudyHive team is always happy to guide you.
              </p>
            </div>
          </div>
          <a
            href="mailto:support@studyhive.com"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F79806] hover:bg-[#E08700] text-white text-sm font-bold transition-all shadow-[0_12px_24px_-8px_rgba(247,152,6,0.5)] shrink-0"
          >
            Contact Support
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Support;
