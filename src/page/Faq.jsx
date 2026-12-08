"use client";

import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const faqs = [
  {
    question: "How do I find the right tutor for my needs?",
    answer:
      "Browse verified tutor profiles and upcoming study sessions by subject, schedule, and registration fee. Read student reviews on each session page to pick the mentor that fits you best.",
  },
  {
    question: "What subjects are available on StudyHive?",
    answer:
      "We cover Mathematics, Physics, Chemistry, Biology, English, Computer Science, Programming, Languages, and standardized exam preparation.",
  },
  {
    question: "Are free study sessions available?",
    answer:
      "Yes! Many tutors host free community sessions alongside paid in-depth workshops. Every session card clearly shows whether it is free or paid before you book.",
  },
  {
    question: "Where do I access study materials and personal notes?",
    answer:
      "Once you book a session, all tutor-uploaded study materials appear inside your Student Dashboard alongside your personal notes manager.",
  },
  {
    question: "Can I become a tutor on StudyHive?",
    answer:
      "Yes. Choose the Tutor role during registration to create study sessions, upload materials, and mentor students directly.",
  },
  {
    question: "What is your cancellation and rescheduling policy?",
    answer:
      "You can cancel or reschedule a booked session up to 24 hours before the scheduled start time without any extra charge.",
  },
  {
    question: "How are StudyHive tutors verified?",
    answer:
      "Every tutor goes through an academic credential review, subject screening, and ongoing student rating checks before their sessions are approved.",
  },
  {
    question: "Can I attend sessions from my phone or tablet?",
    answer:
      "Yes! StudyHive is fully responsive across desktop, tablet, and mobile so you can join live classes, review notes, and download materials anywhere.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="bg-cream py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p
                style={{ fontFamily: "var(--font-kaushan), var(--font-caveat), cursive" }}
                className="text-2xl sm:text-3xl text-honey-500 mb-1.5"
              >
                Every question answered
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-[#0C173B] leading-[1.1] tracking-[-0.025em]">
                Frequently asked questions
              </h2>
              <p className="text-[15.5px] sm:text-[17px] text-[#3A4664] font-medium mt-3 leading-relaxed">
                Everything you need to know about joining sessions, booking
                verified tutors, and organizing your study materials.
              </p>
            </div>

            {/* Soft Support Card */}
            <div className="rounded-3xl bg-icebg p-6 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-royal-600 flex items-center justify-center shadow-soft">
                <MessageCircleQuestion className="w-5 h-5" />
              </div>
              <p className="font-display text-base font-bold text-ink">
                Still have a specific question?
              </p>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Our support team is always happy to help you find the right
                session or tutor.
              </p>
              <Link
                href="/support"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 hover:text-royal-700 pt-1 transition-colors"
              >
                Visit Help Center
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Smoothly Animated Accordion Items */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl bg-white transition-all duration-300 ${
                    isOpen
                      ? "shadow-card ring-1 ring-royal-100"
                      : "shadow-soft hover:shadow-card"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev === index ? null : index))
                    }
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-[15.5px] sm:text-[17px] font-bold text-[#0C173B]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-royal-600 text-white rotate-45"
                          : "bg-royal-50 text-royal-600 rotate-0"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Smooth in-place CSS Grid expand/collapse animation */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-[14.5px] text-[#475573] leading-[1.65]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
