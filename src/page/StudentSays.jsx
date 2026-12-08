"use client";

import { ArrowLeft, ArrowRight, BadgeCheck, Star } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Calculus & Physics Student",
    quote:
      "I went from dreading complex calculus problems to genuinely enjoying them. The boost in my confidence and grades has been incredible.",
  },
  {
    id: 2,
    name: "Sarah Lee",
    role: "Computer Science Undergrad",
    quote:
      "Having live study sessions, shared slides, and personal notes in one calm workspace helped me ace my final exams.",
  },
  {
    id: 3,
    name: "Mark Wilson",
    role: "SAT & Exam Prep Learner",
    quote:
      "Flexible scheduling and thoughtful tutor feedback made it easy to stay consistent alongside a busy school week.",
  },
  {
    id: 4,
    name: "Emily Chen",
    role: "Biology & Chemistry Student",
    quote:
      "The personalized support from verified tutors made all the difference in how prepared I feel walking into exams.",
  },
];

const StudentSays = () => {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-cream py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Warm Photograph with Subtle Tilted Accent Layer */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-[2.25rem] bg-honey-100/80 -rotate-2"
              />
              <div className="relative rounded-[2.25rem] overflow-hidden shadow-card aspect-[4/3]">
                <img
                  src="/images/student-mentor.jpg"
                  alt="Student attending a live online tutoring session"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Heading + Floating Review Carousel Card */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-extrabold text-[#0C173B] leading-[1.1] tracking-[-0.025em]">
              Trusted by learners who want both{" "}
              <span className="text-honey-500 underline decoration-honey-400/50 decoration-4 underline-offset-4">
                confidence and results
              </span>
            </h2>

            <div
              key={active.id}
              className="rounded-3xl bg-white shadow-card p-7 sm:p-8 relative transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-1 text-honey-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-royal-50 text-royal-700 text-[11px] font-semibold">
                  <BadgeCheck className="w-3.5 h-3.5 text-royal-600" />
                  Verified Review
                </span>
              </div>

              <p className="text-base sm:text-lg text-ink leading-relaxed font-medium min-h-[84px]">
                &ldquo;{active.quote}&rdquo;
              </p>

              <div className="mt-6 pt-4 border-t border-line/70 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-royal-50 text-royal-700 font-display text-xs font-bold flex items-center justify-center shrink-0">
                    {active.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      {active.name}
                    </p>
                    <p className="text-xs text-ink-muted">{active.role}</p>
                  </div>
                </div>
                <span className="font-serif text-4xl leading-none text-honey-400/70 select-none">
                  &rdquo;
                </span>
              </div>
            </div>

            {/* Controls + Interactive Dot Indicators */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full bg-ink hover:bg-royal-600 text-white flex items-center justify-center transition-colors shadow-soft"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full bg-ink hover:bg-royal-600 text-white flex items-center justify-center transition-colors shadow-soft"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`View review ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-7 bg-royal-600"
                        : "w-2 bg-royal-100 hover:bg-royal-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentSays;
