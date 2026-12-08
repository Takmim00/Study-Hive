"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Trash2,
  User2,
  X,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const ViewAllSession = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [fee, setFee] = useState(0);
  const [activeTab, setActiveTab] = useState("pending");

  const {
    data: sessions = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["adminAllSessions"],
    queryFn: async () => {
      const { data } = await axios.get("/api/tutors");
      return Array.isArray(data) ? data : [];
    },
  });

  const pendingSessions = sessions.filter((s) => s.status === "Pending");
  const approvedSessions = sessions.filter((s) => s.status === "Approved");
  const rejectedSessions = sessions.filter((s) => s.status === "Rejected");

  const currentList =
    activeTab === "pending"
      ? pendingSessions
      : activeTab === "approved"
      ? approvedSessions
      : rejectedSessions;

  const openApproveModal = (session) => {
    setSelectedSession(session);
    setIsPaid(Number(session.registrationFee) > 0);
    setFee(Number(session.registrationFee) || 0);
    setIsModalOpen(true);
  };

  const handleApprove = async () => {
    if (!selectedSession) return;
    const registrationFee = isPaid ? Number(fee) || 0 : 0;
    try {
      const { data } = await axios.put(`/api/tutors/${selectedSession._id}`, {
        status: "Approved",
        registrationFee,
      });
      if (data.modifiedCount > 0) {
        toast.success("Session approved & published!");
        refetch();
      }
      setIsModalOpen(false);
      setSelectedSession(null);
    } catch {
      toast.error("Failed to approve session.");
    }
  };

  const handleReject = async () => {
    if (!selectedSession || !feedback.trim()) {
      toast.error("Please enter rejection feedback for the tutor.");
      return;
    }
    try {
      const { data } = await axios.put(`/api/tutors/${selectedSession._id}`, {
        status: "Rejected",
      });
      await axios.post("/api/rejects", {
        tutorEmail: selectedSession.email,
        sessionId: selectedSession._id,
        rejectionReason: rejectionReason.trim() || "Needs revision",
        feedback: feedback.trim(),
      });
      if (data.modifiedCount > 0) {
        toast.success("Session rejected with feedback.");
        refetch();
      }
      setIsRejectModalOpen(false);
      setSelectedSession(null);
      setRejectionReason("");
      setFeedback("");
    } catch {
      toast.error("Failed to reject session.");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete this study session?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3B7BF8",
      cancelButtonColor: "#EF4444",
      confirmButtonText: "Yes, delete",
    });
    if (!result.isConfirmed) return;
    try {
      const { data } = await axios.delete(`/api/tutors/${id}`);
      if (data.deletedCount > 0) {
        toast.success("Session deleted.");
        refetch();
      }
    } catch {
      toast.error("Failed to delete session.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading study sessions...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl text-honey-500"
          >
            Session moderation
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            All Study Sessions ({sessions.length})
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Approve tutor submissions, set registration fees, or send revision
            feedback.
          </p>
        </div>

        {/* Status Tabs */}
        <div className="inline-flex gap-1.5 bg-white p-1.5 rounded-full border border-[#EAE2D8] shadow-soft self-start">
          {[
            { id: "pending", label: `Pending (${pendingSessions.length})` },
            { id: "approved", label: `Approved (${approvedSessions.length})` },
            { id: "rejected", label: `Rejected (${rejectedSessions.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-royal-600 text-white shadow-sm"
                  : "text-[#5E6D8C] hover:text-[#0C173B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {currentList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {currentList.map((session) => (
            <article
              key={session._id}
              className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft hover:shadow-card transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-icebg overflow-hidden">
                <img
                  src={session.sessionImage || FALLBACK_IMG}
                  alt={session.sessionTitle}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${
                    session.status === "Approved"
                      ? "bg-emerald-500 text-white"
                      : session.status === "Pending"
                      ? "bg-honey-500 text-[#0C173B]"
                      : "bg-red-500 text-white"
                  }`}
                >
                  {session.status}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-1">
                    {session.sessionTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[#6B7A99] flex items-center gap-1.5">
                    <User2 className="w-3.5 h-3.5 text-royal-600" />
                    {session.name} ({session.email})
                  </p>
                  <p className="mt-2 text-sm text-[#5E6D8C] line-clamp-2">
                    {session.sessionDescription}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#475573]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-honey-500" />
                      {session.sessionDuration}h
                    </span>
                    <span className="text-royal-600">
                      {Number(session.registrationFee) > 0
                        ? `$${session.registrationFee}`
                        : "Free"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-dashed border-[#E6DFD5]">
                  {session.status === "Pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() => openApproveModal(session)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSession(session);
                          setIsRejectModalOpen(true);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </>
                  )}
                  {session.status === "Approved" && (
                    <>
                      <button
                        type="button"
                        onClick={() => openApproveModal(session)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-icebg border border-[#DCE8FA] text-royal-700 text-xs font-bold"
                      >
                        <DollarSign className="w-3.5 h-3.5" />
                        Update Fee
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(session._id)}
                        className="inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </>
                  )}
                  {session.status === "Rejected" && (
                    <button
                      type="button"
                      onClick={() => handleDelete(session._id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove Rejected Session
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <h3 className="font-display text-lg font-extrabold text-[#0C173B]">
            No {activeTab} sessions
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Switch tabs to view sessions in other states.
          </p>
        </div>
      )}

      {/* Approve / Fee Modal */}
      {isModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF9] border border-[#EAE2D8] rounded-[28px] max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
                Approve &amp; Set Pricing
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-cream text-[#6B7A99]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#5E6D8C]">
              Session:{" "}
              <strong className="text-[#0C173B]">
                {selectedSession.sessionTitle}
              </strong>
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsPaid(false);
                  setFee(0);
                }}
                className={`flex-1 py-2.5 rounded-2xl text-xs font-bold border transition-all ${
                  !isPaid
                    ? "bg-royal-600 text-white border-royal-600"
                    : "bg-white text-[#475573] border-[#EAE2D8]"
                }`}
              >
                Free Session ($0)
              </button>
              <button
                type="button"
                onClick={() => setIsPaid(true)}
                className={`flex-1 py-2.5 rounded-2xl text-xs font-bold border transition-all ${
                  isPaid
                    ? "bg-royal-600 text-white border-royal-600"
                    : "bg-white text-[#475573] border-[#EAE2D8]"
                }`}
              >
                Paid Session ($)
              </button>
            </div>

            {isPaid && (
              <div>
                <label className="block text-xs font-bold text-[#475573] mb-1.5">
                  Registration Fee (USD)
                </label>
                <input
                  type="number"
                  min="1"
                  value={fee}
                  onChange={(e) => setFee(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm font-bold text-[#0C173B]"
                />
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-full border border-[#EAE2D8] text-xs font-bold text-[#5E6D8C]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApprove}
                className="px-5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Confirm &amp; Approve
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {isRejectModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF9] border border-[#EAE2D8] rounded-[28px] max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
                Reject Session
              </h3>
              <button
                type="button"
                onClick={() => setIsRejectModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-cream text-[#6B7A99]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#475573] mb-1.5">
                Reason Summary
              </label>
              <input
                type="text"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g., Incomplete syllabus details"
                className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#475573] mb-1.5">
                Detailed Feedback *
              </label>
              <textarea
                rows={3}
                required
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Explain what the tutor should improve before resubmitting..."
                className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsRejectModalOpen(false)}
                className="px-4 py-2 rounded-full border border-[#EAE2D8] text-xs font-bold text-[#5E6D8C]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReject}
                className="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewAllSession;
