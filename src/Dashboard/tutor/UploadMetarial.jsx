"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Calendar,
  CheckCircle2,
  Clock,
  FolderUp,
  Search,
  Upload,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import useAuth from "../../hook/useAuth";
import UploadMetarialModal from "../../modal/UploadMetarialModal";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const UploadMetarial = () => {
  const { user, loading } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Strictly fetch ONLY this tutor's sessions
  const {
    data: sessions = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["tutorSessionsForUpload", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/veiwSession/${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  const { data: myMaterials = [], refetch: refetchMaterials } = useQuery({
    queryKey: ["tutorMaterialsCount", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/veiwMetarial?email=${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  const approvedSessions = useMemo(
    () => sessions.filter((s) => s.status === "Approved"),
    [sessions]
  );
  const pendingSessions = useMemo(
    () => sessions.filter((s) => s.status === "Pending"),
    [sessions]
  );

  const filteredSessions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return approvedSessions;
    return approvedSessions.filter((s) =>
      (s.sessionTitle || "").toLowerCase().includes(q)
    );
  }, [approvedSessions, searchTerm]);

  const handleSubmit = () => {
    refetch();
    refetchMaterials();
    setIsModalOpen(false);
    setSelectedTutor(null);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading your approved sessions...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl text-honey-500"
          >
            Tutor studio
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            Upload Study Materials
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Attach slides, worksheets, and Drive links to your approved
            sessions. Only enrolled students can access them.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search approved sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-white border border-[#EAE2D8] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D89A3]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-[24px] bg-white border border-[#EAE2D8] p-5 shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
              Approved Sessions
            </p>
            <p className="font-display text-2xl font-extrabold text-[#0C173B]">
              {approvedSessions.length}
            </p>
          </div>
        </div>
        <div className="rounded-[24px] bg-white border border-[#EAE2D8] p-5 shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-icebg text-royal-600 flex items-center justify-center shrink-0">
            <FolderUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
              My Materials
            </p>
            <p className="font-display text-2xl font-extrabold text-[#0C173B]">
              {myMaterials.length}
            </p>
          </div>
        </div>
        <div className="rounded-[24px] bg-white border border-[#EAE2D8] p-5 shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FDF0DC] text-honey-600 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
              Pending Approval
            </p>
            <p className="font-display text-2xl font-extrabold text-[#0C173B]">
              {pendingSessions.length}
            </p>
          </div>
        </div>
      </div>

      {/* Approved Sessions Grid */}
      {filteredSessions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSessions.map((session) => {
            const countForSession = myMaterials.filter(
              (m) => m.sessionId === session._id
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
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-emerald-500/95 text-white text-[11px] font-extrabold">
                    Approved
                  </span>
                  <span className="absolute bottom-3 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0C173B] text-[11px] font-extrabold">
                    {countForSession} uploaded
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-2">
                    {session.sessionTitle}
                  </h2>
                  <p className="mt-2 text-xs text-[#6B7A99] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-royal-600" />
                    Closes:{" "}
                    {session.registrationEndDate
                      ? new Date(
                          session.registrationEndDate
                        ).toLocaleDateString()
                      : "Flexible"}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTutor(session);
                      setIsModalOpen(true);
                    }}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Material
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <FolderUp className="w-10 h-10 text-[#9AA6BF] mx-auto mb-3" />
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            No approved sessions ready for upload
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-1.5 max-w-md mx-auto">
            {searchTerm
              ? `No approved sessions match "${searchTerm}".`
              : "Once an admin approves one of your study sessions, you can upload materials for it here."}
          </p>
        </div>
      )}

      <UploadMetarialModal
        isOpen={isModalOpen}
        tutor={selectedTutor}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTutor(null);
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default UploadMetarial;
