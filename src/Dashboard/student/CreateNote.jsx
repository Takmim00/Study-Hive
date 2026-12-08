"use client";

import axios from "axios";
import {
  CheckCircle2,
  FilePlus2,
  NotebookPen,
  Sparkles,
  Trash2,
  User2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import useAuth from "../../hook/useAuth";

const CreateNote = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const handleNote = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const noteData = {
      studentEmail: user?.email,
      title,
      note,
      createdAt: new Date().toISOString(),
    };

    try {
      const { data } = await axios.post("/api/notes", noteData);
      if (data.insertedId) {
        toast.success("Note added successfully!");
        setTimeout(() => {
          router.push("/dashboard/manageNotes");
        }, 1200);
      } else {
        toast.error("Failed to add the note.");
        setIsSubmitting(false);
      }
    } catch (error) {
      toast.error("Error submitting note: " + (error.message || "Unknown error"));
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <ToastContainer position="top-right" autoClose={3000} />

      <div>
        <p
          style={{
            fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
          }}
          className="text-2xl text-honey-500"
        >
          Personal workspace
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
          Create a Study Note
        </h1>
        <p className="text-sm text-[#475573] mt-1">
          Capture formulas, summaries, and questions from your live sessions.
        </p>
      </div>

      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-9">
        <form onSubmit={handleNote} className="space-y-6">
          <div className="rounded-2xl bg-icebg border border-[#DCE8FA] p-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white text-royal-600 flex items-center justify-center shadow-sm shrink-0">
              <User2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6B7A99]">
                Saving as
              </p>
              <p className="text-sm font-bold text-[#0C173B]">{user?.email}</p>
            </div>
          </div>

          <div>
            <label
              htmlFor="title"
              className="block text-[13px] font-bold text-[#0C173B] mb-2"
            >
              Note Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Calculus Integration Key Formulas"
              className="w-full h-12 px-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="note"
                className="block text-[13px] font-bold text-[#0C173B]"
              >
                Note Content
              </label>
              <span className="text-xs font-semibold text-[#7D89A3]">
                {note.length} characters
              </span>
            </div>
            <textarea
              id="note"
              name="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write your study notes, key takeaways, or questions..."
              rows={8}
              className="w-full p-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
              required
            />
          </div>

          <div className="rounded-2xl bg-[#FDF0DC]/60 border border-[#F5E0BD] p-4 flex items-start gap-3 text-xs text-[#6E470A]">
            <Sparkles className="w-4 h-4 text-honey-600 shrink-0 mt-0.5" />
            <span>
              Tip: Break complex topics into short bullet points and add one
              practice question at the end to review before exams.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting || !title || !note}
              className="flex-1 h-12 rounded-full bg-royal-600 hover:bg-royal-700 disabled:opacity-50 text-white text-sm font-bold transition-all shadow-[0_12px_24px_-8px_rgba(59,123,248,0.5)] inline-flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isSubmitting ? "Saving Note..." : "Save Note"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/dashboard/manageNotes")}
              className="h-12 px-6 rounded-full bg-white border border-[#E2DCD2] hover:border-royal-500 text-[#0C173B] text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <NotebookPen className="w-4 h-4 text-royal-600" />
              All Notes
            </button>

            <button
              type="button"
              onClick={() => {
                setTitle("");
                setNote("");
              }}
              className="h-12 px-5 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNote;
