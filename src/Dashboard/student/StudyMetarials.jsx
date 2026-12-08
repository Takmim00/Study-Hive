"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  BookOpen,
  Clock,
  FolderOpen,
  Search,
  User2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import useAuth from "../../hook/useAuth";
import ViewMetarialsModal from "../../modal/ViewMetarialsModal";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

const StudyMetarials = () => {
  const { user, loading } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Only fetch sessions that THIS student actually booked
  const { data: booked = [], isLoading } = useQuery({
    queryKey: ["bookedSessions", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/viewBooked?email=${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  // Deduplicate booked sessions by sessionId so each enrolled session appears once
  const uniqueBooked = useMemo(() => {
    const map = new Map();
    booked.forEach((b) => {
      if (b.sessionId && !map.has(b.sessionId)) {
        map.set(b.sessionId, b);
      }
    });
    return Array.from(map.values());
  }, [booked]);

  const { data: materialData = [], isFetching: isMaterialsLoading } = useQuery({
    queryKey: ["sessionMaterials", selectedSession],
    enabled: !loading && !!selectedSession,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/metarials/session/${selectedSession}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  const filteredSessions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return uniqueBooked;
    return uniqueBooked.filter(
      (b) =>
        (b.sessionTitle || "").toLowerCase().includes(q) ||
        (b.tutorName || "").toLowerCase().includes(q)
    );
  }, [uniqueBooked, searchTerm]);

  const handleModalOpen = (book) => {
    setSelectedSession(book.sessionId);
    setSelectedTitle(book.sessionTitle || "Study Session");
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedSession(null);
    setSelectedTitle("");
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading your enrolled session materials...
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
            Course library
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            My Study Materials
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Access slides, guides, and Drive resources exclusively for sessions
            you&apos;ve booked.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search enrolled sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-white border border-[#EAE2D8] text-sm text-[#0C173B] placeholder:text-[#8492AD] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D89A3] hover:text-[#0C173B]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Enrolled Sessions Grid */}
      {filteredSessions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSessions.map((book) => (
            <article
              key={book.sessionId || book._id}
              className="group bg-white rounded-[28px] border border-[#EAE2D8] shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-icebg overflow-hidden">
                <img
                  src={book.sessionImage || FALLBACK_IMG}
                  alt={book.sessionTitle || "Study Session"}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C173B]/70 via-transparent to-transparent" />
                <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0C173B] text-[11px] font-extrabold shadow-sm">
                  Enrolled
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h2 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-2">
                  {book.sessionTitle}
                </h2>
                <div className="mt-3 space-y-1.5 text-xs font-medium text-[#5E6D8C]">
                  {book.tutorName && (
                    <p className="flex items-center gap-2">
                      <User2 className="w-3.5 h-3.5 text-royal-600" />
                      <span>Mentor: {book.tutorName}</span>
                    </p>
                  )}
                  {book.classStartTime && (
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-honey-500" />
                      <span>
                        {book.classStartTime}
                        {book.classEndTime ? ` – ${book.classEndTime}` : ""}
                      </span>
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleModalOpen(book)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft transition-colors"
                >
                  <FolderOpen className="w-4 h-4" />
                  Open Materials
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-icebg text-royal-600 flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-8 h-8" />
          </div>
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            {searchTerm ? "No matching sessions" : "No study materials yet"}
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-2 max-w-md mx-auto">
            {searchTerm
              ? `No booked sessions match "${searchTerm}".`
              : "Materials are unlocked automatically when you book a study session."}
          </p>
          {searchTerm ? (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="mt-5 px-5 py-2.5 rounded-full bg-royal-600 text-white text-sm font-bold"
            >
              Clear Search
            </button>
          ) : (
            <Link
              href="/course"
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft"
            >
              <BookOpen className="w-4 h-4" />
              Explore Study Sessions
            </Link>
          )}
        </div>
      )}

      <ViewMetarialsModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        materialData={materialData}
        isLoading={isMaterialsLoading}
        sessionTitle={selectedTitle}
      />
    </div>
  );
};

export default StudyMetarials;
