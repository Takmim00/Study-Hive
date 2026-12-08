"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ArrowLeft, Check, NotebookPen } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const UpdateNote = () => {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const { data: noteData, isLoading } = useQuery({
    queryKey: ["singleNote", id],
    enabled: !!id,
    queryFn: async () => {
      const { data } = await axios.get(`/api/notes/${id}`);
      return data;
    },
  });

  useEffect(() => {
    if (noteData) {
      setTitle(noteData.title || "");
      setNote(noteData.note || "");
    }
  }, [noteData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await axios.patch(`/api/updateNotes/${id}`, {
        title: title.trim(),
        note: note.trim(),
      });
      if (data.modifiedCount > 0 || data.matchedCount > 0) {
        toast.success("Note updated successfully!");
        router.push("/dashboard/manageNotes");
      }
    } catch {
      toast.error("Failed to update note.");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <button
        type="button"
        onClick={() => router.push("/dashboard/manageNotes")}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAE2D8] text-sm font-semibold text-[#0C173B] hover:border-royal-500"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Notes
      </button>

      <div>
        <p
          style={{
            fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
          }}
          className="text-2xl text-honey-500"
        >
          Edit note
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight flex items-center gap-2.5">
          <NotebookPen className="w-7 h-7 text-royal-600" />
          Update Study Note
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-8 space-y-5"
      >
        <div>
          <label className="block text-xs font-bold text-[#475573] mb-1.5">
            Note Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm font-semibold text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#475573] mb-1.5">
            Note Content
          </label>
          <textarea
            rows={7}
            required
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 disabled:bg-royal-400 text-white text-sm font-bold shadow-soft"
          >
            <Check className="w-4 h-4" />
            {saving ? "Saving..." : "Save Note"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateNote;
