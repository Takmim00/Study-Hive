"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Calendar,
  ExternalLink,
  FolderOpen,
  Search,
  Trash2,
  User2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const FALLBACK_MAT_IMG =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80";

const ViewAllMetarials = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: materials = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["adminMaterials"],
    queryFn: async () => {
      const { data } = await axios.get("/api/metarial");
      return Array.isArray(data) ? data : [];
    },
  });

  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return materials;
    return materials.filter(
      (m) =>
        (m.title || "").toLowerCase().includes(q) ||
        (m.sessionTitle || "").toLowerCase().includes(q) ||
        (m.tutorEmail || m.email || "").toLowerCase().includes(q)
    );
  }, [materials, searchQuery]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Remove this study material?",
      text: "This will permanently delete the resource from the platform.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3B7BF8",
      cancelButtonColor: "#EF4444",
      confirmButtonText: "Yes, delete",
    });

    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.delete(`/api/veiwMetarial/${id}`);
      if (data.deletedCount > 0) {
        toast.success("Material removed successfully.");
        refetch();
      }
    } catch {
      toast.error("Failed to remove material.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading platform study materials...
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
            Content moderation
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            All Study Materials ({materials.length})
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Review and moderate all tutor-uploaded study resources across
            StudyHive.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, session, tutor..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-white border border-[#EAE2D8] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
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
      </div>

      {filteredMaterials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => (
            <article
              key={material._id}
              className="group rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-icebg overflow-hidden">
                <img
                  src={material.materialImage || FALLBACK_MAT_IMG}
                  alt={material.title || material.sessionTitle || "Material"}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_MAT_IMG;
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C173B]/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0C173B] text-[11px] font-extrabold">
                  {material.sessionTitle || "Study Session"}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0C173B] line-clamp-2">
                    {material.title || `${material.sessionTitle} Study Pack`}
                  </h2>
                  <div className="mt-2.5 space-y-1 text-xs text-[#6B7A99]">
                    <p className="flex items-center gap-1.5 truncate">
                      <User2 className="w-3.5 h-3.5 text-royal-600 shrink-0" />
                      <span className="truncate">
                        {material.tutorEmail || material.email || "Tutor"}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-honey-500 shrink-0" />
                      <span>
                        {material.createdAt
                          ? new Date(material.createdAt).toLocaleDateString()
                          : "Published"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  {material.googleDriveLink && (
                    <a
                      href={material.googleDriveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-icebg border border-[#DCE8FA] text-royal-700 hover:bg-royal-50 text-xs font-bold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Link
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(material._id)}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <FolderOpen className="w-10 h-10 text-[#9AA6BF] mx-auto mb-3" />
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            No study materials found
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-1">
            {searchQuery
              ? `No materials match "${searchQuery}".`
              : "No materials have been uploaded yet."}
          </p>
        </div>
      )}
    </div>
  );
};

export default ViewAllMetarials;
