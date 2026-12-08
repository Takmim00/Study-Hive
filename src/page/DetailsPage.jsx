"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  Sparkles,
  Star,
  Tag,
  User2,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../hook/useAuth";
import useRole from "../hook/useRole";
import PurchaseModal from "../modal/Purchasemodal";

const DetailsPage = () => {
  const [role, isRoleLoading] = useRole();
  const { user } = useAuth();
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  const { data: session, isLoading: isSessionLoading } = useQuery({
    queryKey: ["session", id],
    enabled: !!id,
    queryFn: async () => {
      const { data } = await axios.get(`/api/tutors/${id}`);
      return data;
    },
  });

  const { data: reviews = [], isLoading: isReviewLoading } = useQuery({
    queryKey: ["review", id],
    enabled: !!id,
    queryFn: async () => {
      const { data } = await axios.get(`/api/review/session/${id}`);
      return Array.isArray(data) ? data : [];
    },
  });

  // Check if the logged-in student already booked this session
  const { data: userBookings = [] } = useQuery({
    queryKey: ["userBookedCheck", user?.email],
    enabled: !!user?.email && role === "student",
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/viewBooked?email=${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  const existingBooking = userBookings.find((b) => b.sessionId === id);

  const calculateAverageRating = () => {
    if (!reviews || reviews.length === 0) return "New";
    const total = reviews.reduce(
      (sum, review) => sum + Number.parseFloat(review.rating),
      0
    );
    return (total / reviews.length).toFixed(1);
  };

  const isRegistrationClosed =
    session && new Date() > new Date(session.registrationEndDate);
  const isDisabled =
    isRegistrationClosed || role === "admin" || role === "tutor";

  const handleBookingClick = () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (session.registrationFee > 0) {
      setIsPurchaseModalOpen(true);
    } else {
      handleBooking();
    }
  };

  const handleBooking = async () => {
    if (isBooking) return;
    setIsBooking(true);
    try {
      const bookingData = {
        sessionId: id,
        sessionTitle: session.sessionTitle,
        registrationFee: session.registrationFee || 0,
        bookedAt: new Date().toISOString(),
        name: user?.displayName,
        email: user?.email,
        tutorName: session.name,
        tutorEmail: session.email,
        sessionDescription: session.sessionDescription,
        sessionImage: session.sessionImage,
        registrationStartDate: session.registrationStartDate,
        registrationEndDate: session.registrationEndDate,
        classStartTime: session.classStartTime,
        classEndTime: session.classEndTime,
        sessionDuration: Number.parseFloat(session.sessionDuration),
        status: session.status,
      };

      const res = await axios.post(`/api/booked`, bookingData);
      if (res.data.insertedId) {
        await queryClient.invalidateQueries({
          queryKey: ["session", user?.email],
        });
        toast.success(`${session.sessionTitle} booked successfully!`);
        router.push("/dashboard/viewBooked");
      }
    } catch (err) {
      toast.error(err.message || "Booking failed. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };

  const handlePayment = async () => {
    try {
      const bookingData = {
        sessionId: id,
        sessionTitle: session.sessionTitle,
        registrationFee: session.registrationFee,
        bookedAt: new Date().toISOString(),
        name: user?.displayName,
        email: user?.email,
        tutorName: session.name,
        tutorEmail: session.email,
        sessionDescription: session.sessionDescription,
        sessionImage: session.sessionImage,
        registrationStartDate: session.registrationStartDate,
        registrationEndDate: session.registrationEndDate,
        classStartTime: session.classStartTime,
        classEndTime: session.classEndTime,
        sessionDuration: Number.parseFloat(session.sessionDuration),
        status: session.status,
      };

      const res = await axios.post(`/api/booked`, bookingData);
      if (res.data.insertedId) {
        toast.success(`${session.sessionTitle} Session is Booked`);
        setIsPurchaseModalOpen(false);
        router.push("/dashboard/viewBooked");
      }
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  if (isSessionLoading || isReviewLoading || isRoleLoading) {
    return (
      <div className="min-h-[60vh] bg-cream flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  return (
    <section className="bg-cream min-h-[calc(100vh-76px)] py-10 sm:py-14">

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAE2D8] text-sm font-semibold text-[#0C173B] hover:border-royal-500 hover:text-royal-600 mb-7 transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sessions
        </button>

        {session && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-up">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-6">
              {/* Hero Banner Image Card */}
              <div className="rounded-[32px] bg-white border border-[#EAE2D8] shadow-[0_18px_46px_-16px_rgba(12,23,59,0.1)] overflow-hidden">
                <div className="relative h-72 sm:h-96 bg-icebg">
                  <img
                    src={session.sessionImage || "/studyHive.png"}
                    alt={session.sessionTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C173B]/85 via-[#0C173B]/35 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold ${
                          isRegistrationClosed
                            ? "bg-[#FAF5EB] text-[#3A4664]"
                            : "bg-royal-600 text-white"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isRegistrationClosed
                          ? "Registration Closed"
                          : "Registration Open"}
                      </span>

                      <span className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {calculateAverageRating()} ({reviews.length})
                      </span>
                    </div>

                    <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                      {session.sessionTitle}
                    </h1>

                    <p className="inline-flex items-center gap-2 text-sm sm:text-base text-[#DCE9FF] mt-2 font-medium">
                      <User2 className="w-4 h-4 text-[#FFC93C]" />
                      Hosted by {session.name}
                    </p>
                  </div>
                </div>

                {/* Pill Tab Switcher */}
                <div className="px-6 sm:px-8 pt-5 border-b border-[#EFE9DF] flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("details")}
                    className={`px-5 py-3 text-sm font-bold border-b-2 transition-colors ${
                      activeTab === "details"
                        ? "border-royal-600 text-royal-600"
                        : "border-transparent text-[#6B7A99] hover:text-[#0C173B]"
                    }`}
                  >
                    Session Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("reviews")}
                    className={`px-5 py-3 text-sm font-bold border-b-2 transition-colors inline-flex items-center gap-2 ${
                      activeTab === "reviews"
                        ? "border-royal-600 text-royal-600"
                        : "border-transparent text-[#6B7A99] hover:text-[#0C173B]"
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    Reviews ({reviews.length})
                  </button>
                </div>

                <div className="p-6 sm:p-8">
                  {activeTab === "details" ? (
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-display text-xl font-extrabold text-[#0C173B] mb-2.5">
                          About This Session
                        </h2>
                        <p className="text-[15px] text-[#475573] leading-[1.75]">
                          {session.sessionDescription}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="rounded-2xl bg-icebg border border-[#DCE8FA] p-5 space-y-3">
                          <h3 className="font-display text-base font-extrabold text-[#0C173B] flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-royal-600" />
                            Registration Window
                          </h3>
                          <div className="text-sm space-y-1.5 text-[#3A4664]">
                            <p>
                              <span className="text-[#6B7A99]">Opens:</span>{" "}
                              <strong className="text-[#0C173B]">
                                {new Date(
                                  session.registrationStartDate
                                ).toLocaleDateString()}
                              </strong>
                            </p>
                            <p>
                              <span className="text-[#6B7A99]">Closes:</span>{" "}
                              <strong className="text-[#0C173B]">
                                {new Date(
                                  session.registrationEndDate
                                ).toLocaleDateString()}
                              </strong>
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-[#FDF0DC]/60 border border-[#F5E0BD] p-5 space-y-3">
                          <h3 className="font-display text-base font-extrabold text-[#0C173B] flex items-center gap-2">
                            <Clock className="w-4 h-4 text-honey-600" />
                            Class Schedule
                          </h3>
                          <div className="text-sm space-y-1.5 text-[#3A4664]">
                            <p>
                              <span className="text-[#6B7A99]">Time:</span>{" "}
                              <strong className="text-[#0C173B]">
                                {session.classStartTime} – {session.classEndTime}
                              </strong>
                            </p>
                            <p>
                              <span className="text-[#6B7A99]">Duration:</span>{" "}
                              <strong className="text-[#0C173B]">
                                {session.sessionDuration} hours
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h2 className="font-display text-xl font-extrabold text-[#0C173B]">
                        Student Reviews
                      </h2>

                      {reviews.length === 0 ? (
                        <div className="rounded-2xl bg-cream border border-[#EAE2D8] py-10 px-6 text-center">
                          <p className="text-sm font-medium text-[#6B7A99]">
                            No reviews yet for this session. Be the first to
                            share your experience!
                          </p>
                        </div>
                      ) : (
                        reviews.map((review, i) => (
                          <div
                            key={i}
                            className="rounded-2xl bg-cream/70 border border-[#EAE2D8] p-5"
                          >
                            <div className="flex items-center justify-between gap-3 mb-2.5">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-royal-100 text-royal-700 font-display text-sm font-extrabold flex items-center justify-center">
                                  {review.name
                                    ? review.name.charAt(0).toUpperCase()
                                    : "U"}
                                </div>
                                <div>
                                  <p className="font-display text-sm font-bold text-[#0C173B]">
                                    {review.name || "Student"}
                                  </p>
                                  <p className="text-xs text-[#6B7A99]">
                                    {new Date(review.date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-0.5 text-honey-500">
                                {[...Array(5)].map((_, index) => (
                                  <Star
                                    key={index}
                                    className={`w-4 h-4 ${
                                      index < review.rating
                                        ? "fill-current"
                                        : "text-[#DFD8CC]"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-[#3A4664] leading-relaxed">
                              {review.review}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sticky Booking Summary Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-[0_18px_46px_-16px_rgba(12,23,59,0.1)] p-6 sm:p-7 space-y-6">
                <div className="flex items-center justify-between pb-5 border-b border-dashed border-[#E2DCD2]">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
                      Registration Fee
                    </p>
                    <p className="font-display text-3xl font-extrabold text-[#0C173B] mt-1">
                      {session.registrationFee > 0
                        ? `$${session.registrationFee}`
                        : "Free"}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FDF0DC] text-honey-600 flex items-center justify-center">
                    <Tag className="w-5 h-5" />
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-[#3A4664]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-honey-500 shrink-0" />
                    <span>Live interactive class with {session.name}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-honey-500 shrink-0" />
                    <span>Full access to tutor-shared study materials</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-honey-500 shrink-0" />
                    <span>Personal study notes workspace included</span>
                  </li>
                </ul>

                <div>
                  {existingBooking ? (
                    <button
                      type="button"
                      onClick={() =>
                        router.push(
                          `/dashboard/viewBooked/viewBookedDetails/${existingBooking._id}`
                        )
                      }
                      className="w-full h-12 rounded-full text-[15px] font-bold transition-all inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-soft"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Already Enrolled — Open Study Pass
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isDisabled || isBooking}
                      onClick={handleBookingClick}
                      className={`w-full h-12 rounded-full text-[15px] font-bold transition-all inline-flex items-center justify-center gap-2 ${
                        isDisabled || isBooking
                          ? "bg-[#E2DCD2] text-[#7D89A3] cursor-not-allowed"
                          : "bg-royal-600 hover:bg-royal-700 text-white shadow-[0_12px_26px_-8px_rgba(59,123,248,0.5)] hover:-translate-y-0.5"
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      {isBooking
                        ? "Booking Session..."
                        : isRegistrationClosed
                        ? "Registration Closed"
                        : "Book This Session"}
                    </button>
                  )}
                  {!user && !isDisabled && (
                    <p className="text-center text-xs text-[#6B7A99] mt-2.5">
                      You will be asked to sign in before booking.
                    </p>
                  )}
                  {(isDisabled && role === "admin") || role === "tutor" ? (
                    <p className="text-center text-xs text-[#6B7A99] mt-2.5">
                      Admins and tutors cannot book student sessions.
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Purchase Modal */}
      {session && (
        <PurchaseModal
          session={session}
          isOpen={isPurchaseModalOpen}
          closeModal={() => setIsPurchaseModalOpen(false)}
          handlePayment={handlePayment}
        />
      )}
    </section>
  );
};

export default DetailsPage;
