"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  Calendar,
  FilePlus2,
  NotebookPen,
  Pencil,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Swal from "sweetalert2";
import useAuth from "../../hook/useAuth";

const ManageNote = () => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedNotes, setExpandedNotes] = useState({});
  const [sortBy, setSortBy] = useState("newest");

  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/veiwNotes?email=${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  const toggleNoteExpansion = (id) => {
    setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Delete this note?",
      text: "You won't be able to recover it once deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3B7BF8",
      cancelButtonColor: "#EF4444",
      confirmButtonText: "Yes, delete it",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`/api/notes/${_id}`, { method: "DELETE" })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "Your note has been deleted.",
                icon: "success",
              });
              queryClient.invalidateQueries(["notes", user?.email]);
            }
          });
      }
    });
  };

  const filteredNotes = notes
    .filter(
      (n) =>
        (n.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (n.note || "").toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "title") return (a.title || "").localeCompare(b.title || "");
      if (sortBy === "oldest")
        return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

  const formatDate = (dateString) => {
    if (!dateString) return "Recently saved";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl text-honey-500"
          >
            Personal Library
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            Manage Notes ({notes.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => router.push("/dashboard/createNote")}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold shadow-soft transition-all"
        >
          <FilePlus2 className="w-4 h-4" />
          New Note
        </button>
      </div>

      {/* Search & Sort Bar */}
      <div className="rounded-2xl bg-white border border-[#EAE2D8] p-3 shadow-soft flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search notes by title or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-11 pl-10 pr-9 rounded-xl bg-cream/70 border border-[#EAE2D8] text-sm text-[#0C173B] placeholder:text-[#8C96AA] outline-none focus:ring-2 focus:ring-royal-600"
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
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="h-11 px-4 rounded-xl bg-cream/70 border border-[#EAE2D8] text-sm font-semibold text-[#0C173B] outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Title (A–Z)</option>
        </select>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <div
              key={note._id}
              className="rounded-[24px] bg-white border border-[#EAE2D8] p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-1">
                    {note.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FDF0DC] text-[#B86A00] text-[11px] font-bold shrink-0">
                    Note
                  </span>
                </div>

                <p className="inline-flex items-center gap-1.5 text-xs text-[#7D89A3] mb-3">
                  <Calendar className="w-3.5 h-3.5 text-royal-500" />
                  {formatDate(note.createdAt)}
                </p>

                <p className="text-sm text-[#475573] leading-relaxed">
                  {expandedNotes[note._id] || (note.note || "").length <= 140
                    ? note.note
                    : `${note.note.substring(0, 140)}...`}
                  {(note.note || "").length > 140 && (
                    <button
                      type="button"
                      onClick={() => toggleNoteExpansion(note._id)}
                      className="text-royal-600 hover:text-royal-700 font-bold ml-1.5"
                    >
                      {expandedNotes[note._id] ? "Show less" : "Read more"}
                    </button>
                  )}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-dashed border-[#E2DCD2] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    router.push(`/dashboard/manageNotes/updateNotes/${note._id}`)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-600 hover:text-royal-700"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(note._id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <div className="w-14 h-14 rounded-full bg-[#FDF0DC] text-honey-500 flex items-center justify-center mx-auto mb-4">
            <NotebookPen className="w-6 h-6" />
          </div>
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            {searchTerm ? "No matching notes found" : "No notes yet"}
          </h3>
          <p className="text-sm text-[#475573] mt-1.5 mb-6">
            {searchTerm
              ? "Try another keyword or clear your search filter."
              : "Create your first study note to organize what you learn."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              router.push("/dashboard/createNote");
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold transition-colors"
          >
            <FilePlus2 className="w-4 h-4" />
            Create Your First Note
          </button>
        </div>
      )}
    </div>
  );
};

export default ManageNote;
