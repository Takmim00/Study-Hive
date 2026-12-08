"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  GraduationCap,
  Send,
  Star,
  User2,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hook/useAuth";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const ViewDetails = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: session, isLoading } = useQuery({
    queryKey: ["bookedDetail", id],
    enabled: !!id,
    queryFn: async () => {
      const { data } = await axios.get(`/api/booked/${id}`);
      return data;
    },
  });

  const handleReview = async (e) => {
    e.preventDefault();
    if (!rating) {
      toast.error("Please select a star rating.");
      return;
    }
    setIsSubmitting(true);
    const form = e.target;
    const review = form.review.value.trim();

    const reviewPayload = {
      name: user?.displayName || "Student",
      studentName: user?.displayName || "Student",
      studentEmail: user?.email,
      sessionId: session.sessionId,
      sessionName: session.sessionTitle,
      review,
      rating,
      date: new Date().toISOString(),
    };

    try {
      const { data } = await axios.post("/api/reviews", reviewPayload);
      if (data.insertedId) {
        form.reset();
        toast.success("Thank you! Your review has been published.");
        setTimeout(() => router.push("/dashboard/viewBooked"), 1000);
      } else {
        toast.error("Could not submit review. Please try again.");
      }
    } catch (error) {
      toast.error("Error submitting review: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[360px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Opening your study pass...
        </p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] p-10 text-center">
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Booked session not found.
        </p>
        <button
          type="button"
          onClick={() => router.push("/dashboard/viewBooked")}
          className="mt-4 px-5 py-2.5 rounded-full bg-royal-600 text-white text-sm font-bold"
        >
          Back to Booked Sessions
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <button
        type="button"
        onClick={() => router.push("/dashboard/viewBooked")}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAE2D8] text-sm font-semibold text-[#0C173B] hover:border-royal-500 hover:text-royal-600 transition-colors shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Study Passes
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Main Session Pass Card */}
        <div className="lg:col-span-8 rounded-[30px] bg-white border border-[#EAE2D8] shadow-soft overflow-hidden">
          <div className="relative h-64 sm:h-72 bg-icebg overflow-hidden">
            <img
              src={session.sessionImage || FALLBACK_IMG}
              alt={session.sessionTitle || "Session"}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C173B]/80 via-[#0C173B]/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-extrabold mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Enrolled Study Pass
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                {session.sessionTitle}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-7 space-y-6">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#0C173B] mb-2">
                Session Overview
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475573] leading-relaxed">
                {session.sessionDescription}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-cream/70 border border-[#EAE2D8] p-4 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3] flex items-center gap-1.5">
                  <User2 className="w-3.5 h-3.5 text-royal-600" />
                  Student
                </p>
                <p className="font-display text-sm font-extrabold text-[#0C173B]">
                  {session.name || user?.displayName}
                </p>
                <p className="text-xs text-[#5E6D8C] truncate">
                  {session.email}
                </p>
              </div>

              <div className="rounded-2xl bg-icebg/80 border border-[#DCE8FA] p-4 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3] flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-royal-600" />
                  Tutor / Mentor
                </p>
                <p className="font-display text-sm font-extrabold text-[#0C173B]">
                  {session.tutorName || "StudyHive Tutor"}
                </p>
                <p className="text-xs text-[#5E6D8C] truncate">
                  {session.tutorEmail}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FDF0DC]/50 border border-[#F5E0BD] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B86A00] flex items-center gap-1.5 mb-3">
                <Clock className="w-3.5 h-3.5" />
                Class Schedule
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-[#EFE4D0] p-3">
                  <p className="text-[11px] font-semibold text-[#7D89A3]">
                    Start Time
                  </p>
                  <p className="text-sm font-bold text-[#0C173B] mt-0.5">
                    {session.classStartTime || "Flexible"}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#EFE4D0] p-3">
                  <p className="text-[11px] font-semibold text-[#7D89A3]">
                    End Time
                  </p>
                  <p className="text-sm font-bold text-[#0C173B] mt-0.5">
                    {session.classEndTime || "Flexible"}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#EFE4D0] p-3">
                  <p className="text-[11px] font-semibold text-[#7D89A3]">
                    Duration
                  </p>
                  <p className="text-sm font-bold text-[#0C173B] mt-0.5">
                    {session.sessionDuration
                      ? `${session.sessionDuration} hours`
                      : "Self-paced"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review Form Card */}
        <div className="lg:col-span-4 rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sticky top-6">
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-xl text-honey-500"
          >
            Share your thoughts
          </p>
          <h2 className="font-display text-xl font-extrabold text-[#0C173B]">
            Rate This Session
          </h2>
          <p className="text-xs text-[#5E6D8C] mt-1 mb-5">
            Your review helps fellow students pick the right study sessions.
          </p>

          <form onSubmit={handleReview} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#475573] mb-1.5">
                Rating ({rating}/5)
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setRating(starVal)}
                    onMouseEnter={() => setHoverRating(starVal)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
                    aria-label={`Rate ${starVal} stars`}
                  >
                    <Star
                      className={`w-7 h-7 ${
                        (hoverRating || rating) >= starVal
                          ? "text-honey-500 fill-current"
                          : "text-[#DFD8CC]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="review"
                className="block text-xs font-bold text-[#475573] mb-1.5"
              >
                Your Review
              </label>
              <textarea
                id="review"
                name="review"
                rows={4}
                required
                placeholder="How was the tutor's explanation and session quality?"
                className="w-full rounded-2xl bg-cream/60 border border-[#E2DCD2] px-4 py-3 text-sm text-[#0C173B] placeholder:text-[#8492AD] focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-full bg-royal-600 hover:bg-royal-700 disabled:bg-royal-400 text-white text-sm font-bold shadow-soft transition-colors inline-flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? "Submitting..." : "Publish Review"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
