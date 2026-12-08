"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Calendar,
  Check,
  Clock,
  Pencil,
  PlusCircle,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import UserAvatar from "../../components/shared/UserAvatar";
import useAuth from "../../hook/useAuth";
import UploadMetarialModal from "../../modal/UploadMetarialModal";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const ViewSession = () => {
  const { user, loading } = useAuth();
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [rosterSession, setRosterSession] = useState(null);
  const [uploadTarget, setUploadTarget] = useState(null);
  const [editSession, setEditSession] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Strictly fetch ONLY this tutor's sessions
  const {
    data: sessions = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["tutor", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/veiwSession/${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  // Fetch bookings for this tutor's sessions so we can show enrolled students per session
  const { data: myBookings = [] } = useQuery({
    queryKey: ["tutorSessionBookings", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/tutor-bookings/${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  const handleRequestApproval = async (sessionId) => {
    try {
      const { data } = await axios.put(`/api/tutors/${sessionId}`, {
        status: "Pending",
      });
      if (data.modifiedCount > 0) {
        toast.success("Re-approval request submitted!");
        refetch();
      } else {
        toast.info("Session is already pending review.");
      }
    } catch {
      toast.error("Failed to submit approval request.");
    }
  };

  const handleDeleteSession = async (sessionId) => {
    const result = await Swal.fire({
      title: "Delete this study session?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3B7BF8",
      cancelButtonColor: "#EF4444",
      confirmButtonText: "Yes, delete it",
    });
    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.delete(`/api/tutors/${sessionId}`);
      if (data.deletedCount > 0) {
        toast.success("Study session deleted.");
        refetch();
      }
    } catch {
      toast.error("Failed to delete session.");
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editSession) return;
    setSavingEdit(true);
    try {
      await axios.put(`/api/tutors/${editSession._id}`, {
        sessionTitle: editSession.sessionTitle.trim(),
        sessionDescription: editSession.sessionDescription.trim(),
        registrationStartDate: editSession.registrationStartDate,
        registrationEndDate: editSession.registrationEndDate,
        classStartTime: editSession.classStartTime,
        classEndTime: editSession.classEndTime,
        sessionDuration: Number.parseFloat(editSession.sessionDuration) || 1,
        sessionImage: editSession.sessionImage?.trim() || FALLBACK_IMG,
      });
      toast.success("Session updated successfully!");
      setEditSession(null);
      refetch();
    } catch {
      toast.error("Failed to update session.");
    } finally {
      setSavingEdit(false);
    }
  };

  const statusCounts = useMemo(
    () => ({
      all: sessions.length,
      approved: sessions.filter((s) => s.status === "Approved").length,
      pending: sessions.filter((s) => s.status === "Pending").length,
      rejected: sessions.filter((s) => s.status === "Rejected").length,
    }),
    [sessions]
  );

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchStatus =
        activeFilter === "all" ||
        (s.status || "").toLowerCase() === activeFilter;
      const matchSearch = (s.sessionTitle || "")
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [sessions, activeFilter, searchQuery]);

  const rosterStudents = useMemo(() => {
    if (!rosterSession) return [];
    return myBookings.filter((b) => b.sessionId === rosterSession._id);
  }, [myBookings, rosterSession]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading your study sessions...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">
      {/* Header + Quick Create CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl text-honey-500"
          >
            Teaching schedule
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            My Study Sessions
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Edit sessions, view enrolled students, upload study materials, and
            track approval status.
          </p>
        </div>

        <Link
          href="/dashboard/createStudy"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft transition-all hover:-translate-y-0.5 self-start"
        >
          <PlusCircle className="w-4 h-4" />
          Create Session
        </Link>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white border border-[#EAE2D8] rounded-[24px] p-4 shadow-soft">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your sessions..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-cream/80 border border-[#E6DFD5] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D89A3]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 bg-cream/90 p-1 rounded-full border border-[#EAE2D8]">
          {[
            { id: "all", label: `All (${statusCounts.all})` },
            { id: "approved", label: `Approved (${statusCounts.approved})` },
            { id: "pending", label: `Pending (${statusCounts.pending})` },
            { id: "rejected", label: `Rejected (${statusCounts.rejected})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeFilter === tab.id
                  ? "bg-royal-600 text-white shadow-sm"
                  : "text-[#5E6D8C] hover:text-[#0C173B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sessions Grid */}
      {filteredSessions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSessions.map((session) => {
            const enrolledCount = myBookings.filter(
              (b) => b.sessionId === session._id
            ).length;

            return (
              <article
                key={session._id}
                className="group rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
              >
                <div className="relative h-44 bg-icebg overflow-hidden">
                  <img
                    src={session.sessionImage || FALLBACK_IMG}
                    alt={session.sessionTitle}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C173B]/70 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                      session.status === "Approved"
                        ? "bg-emerald-500 text-white"
                        : session.status === "Pending"
                        ? "bg-honey-500 text-[#0C173B]"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {session.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRosterSession(session)}
                    className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 hover:bg-white text-[#0C173B] text-[11px] font-extrabold shadow-sm transition-colors"
                  >
                    <Users className="w-3.5 h-3.5 text-royal-600" />
                    {enrolledCount}{" "}
                    {enrolledCount === 1 ? "Student" : "Students"}
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-1">
                        {session.sessionTitle}
                      </h2>
                      <span className="font-display text-sm font-extrabold text-royal-600 shrink-0">
                        {Number(session.registrationFee) > 0
                          ? `$${session.registrationFee}`
                          : "Free"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#5E6D8C] line-clamp-2">
                      {session.sessionDescription}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-[#6B7A99]">
                      <p className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-royal-600" />
                        {session.registrationStartDate} –{" "}
                        {session.registrationEndDate}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-honey-500" />
                        {session.classStartTime} – {session.classEndTime} (
                        {session.sessionDuration}h)
                      </p>
                    </div>
                  </div>

                  {/* Action Bar for Real-World Tutor Management */}
                  <div className="pt-3 border-t border-dashed border-[#E6DFD5] flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setEditSession({ ...session })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cream border border-[#EAE2D8] hover:border-royal-500 text-[#0C173B] text-xs font-bold transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => setRosterSession(session)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-icebg border border-[#DCE8FA] text-royal-700 hover:bg-royal-50 text-xs font-bold transition-colors"
                    >
                      <Users className="w-3.5 h-3.5" />
                      Students
                    </button>

                    {session.status === "Approved" && (
                      <button
                        type="button"
                        onClick={() => setUploadTarget(session)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Material
                      </button>
                    )}

                    {session.status === "Rejected" && (
                      <button
                        type="button"
                        onClick={() => handleRequestApproval(session._id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Resubmit
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDeleteSession(session._id)}
                      aria-label="Delete session"
                      className="ml-auto inline-flex items-center justify-center p-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            No study sessions found
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-1.5">
            Create your first study session to start teaching on StudyHive.
          </p>
          <Link
            href="/dashboard/createStudy"
            className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft"
          >
            <PlusCircle className="w-4 h-4" />
            Create Your First Session
          </Link>
        </div>
      )}

      {/* Enrolled Students Roster Modal */}
      {rosterSession && (
        <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF9] border border-[#EAE2D8] rounded-[28px] max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-[#0842B4] to-[#0C173B] px-6 py-5 text-white flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#FDE68A] uppercase tracking-wider">
                  Enrolled Roster
                </p>
                <h3 className="font-display text-lg font-extrabold truncate max-w-[320px]">
                  {rosterSession.sessionTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRosterSession(null)}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
              {rosterStudents.length > 0 ? (
                rosterStudents.map((b) => (
                  <div
                    key={b._id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-[#EAE2D8] p-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <UserAvatar
                        name={b.name}
                        email={b.email}
                        sizeClass="w-9 h-9"
                        textClass="text-xs"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0C173B] truncate">
                          {b.name || "Student"}
                        </p>
                        <p className="text-xs text-[#6B7A99] truncate">
                          {b.email}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-royal-600 shrink-0">
                      {Number(b.registrationFee) > 0
                        ? `$${b.registrationFee}`
                        : "Free"}
                    </span>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center">
                  <Users className="w-9 h-9 text-[#9AA6BF] mx-auto mb-2" />
                  <p className="font-display text-base font-extrabold text-[#0C173B]">
                    No students booked yet
                  </p>
                  <p className="text-xs text-[#6B7A99] mt-1">
                    When students enroll in this session, they will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Session Modal */}
      {editSession && (
        <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF9] border border-[#EAE2D8] rounded-[28px] max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-white border-b border-[#EFE9DF] flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#0C173B]">
                Edit Study Session
              </h3>
              <button
                type="button"
                onClick={() => setEditSession(null)}
                className="p-1.5 rounded-full hover:bg-cream text-[#6B7A99]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={handleSaveEdit}
              className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
            >
              <div>
                <label className="block text-xs font-bold text-[#475573] mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={editSession.sessionTitle || ""}
                  onChange={(e) =>
                    setEditSession((prev) => ({
                      ...prev,
                      sessionTitle: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#475573] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={editSession.sessionDescription || ""}
                  onChange={(e) =>
                    setEditSession((prev) => ({
                      ...prev,
                      sessionDescription: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#475573] mb-1">
                    Reg. Start
                  </label>
                  <input
                    type="date"
                    value={editSession.registrationStartDate || ""}
                    onChange={(e) =>
                      setEditSession((prev) => ({
                        ...prev,
                        registrationStartDate: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E2DCD2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#475573] mb-1">
                    Reg. End
                  </label>
                  <input
                    type="date"
                    value={editSession.registrationEndDate || ""}
                    onChange={(e) =>
                      setEditSession((prev) => ({
                        ...prev,
                        registrationEndDate: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E2DCD2] text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#475573] mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={editSession.classStartTime || ""}
                    onChange={(e) =>
                      setEditSession((prev) => ({
                        ...prev,
                        classStartTime: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E2DCD2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#475573] mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={editSession.classEndTime || ""}
                    onChange={(e) =>
                      setEditSession((prev) => ({
                        ...prev,
                        classEndTime: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E2DCD2] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#475573] mb-1">
                    Hours
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={editSession.sessionDuration || 1}
                    onChange={(e) =>
                      setEditSession((prev) => ({
                        ...prev,
                        sessionDuration: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E2DCD2] text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditSession(null)}
                  className="px-4 py-2 rounded-full border border-[#EAE2D8] text-xs font-bold text-[#5E6D8C]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold"
                >
                  <Check className="w-3.5 h-3.5" />
                  {savingEdit ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Upload Material Modal */}
      <UploadMetarialModal
        isOpen={!!uploadTarget}
        tutor={uploadTarget}
        onClose={() => setUploadTarget(null)}
        onSubmit={() => {
          setUploadTarget(null);
          refetch();
        }}
      />
    </div>
  );
};

export default ViewSession;
