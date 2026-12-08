"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  Calendar,
  ExternalLink,
  FolderOpen,
  Pencil,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import useAuth from "../../hook/useAuth";
import UpdateMetarialModal from "../../modal/UpdateMetarialModal";

const FALLBACK_MAT_IMG =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80";

const ViewMaterials = () => {
  const { user, loading } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Strictly fetch ONLY materials uploaded by THIS tutor
  const {
    data: materials = [],
    refetch: refetchMaterials,
    isLoading,
  } = useQuery({
    queryKey: ["materials", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(`/api/veiwMetarial?email=${user?.email}`);
      return Array.isArray(data) ? data : [];
    },
  });

  const filteredMaterials = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return materials;
    return materials.filter(
      (m) =>
        (m.title || "").toLowerCase().includes(q) ||
        (m.sessionTitle || "").toLowerCase().includes(q)
    );
  }, [materials, searchTerm]);

  const handleDeleteMaterial = async (id) => {
    const result = await Swal.fire({
      title: "Delete this material?",
      text: "Students will no longer see this resource.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3B7BF8",
      cancelButtonColor: "#EF4444",
      confirmButtonText: "Yes, delete it",
    });

    if (!result.isConfirmed) return;

    try {
      const { data } = await axios.delete(`/api/veiwMetarial/${id}`);
      if (data.deletedCount > 0) {
        toast.success("Material deleted successfully.");
        refetchMaterials();
      }
    } catch {
      toast.error("Failed to delete material.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
        <p className="text-sm font-semibold text-[#5E6D8C]">
          Loading your uploaded materials...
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
            Resource library
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            My Uploaded Materials ({materials.length})
          </h1>
          <p className="text-sm text-[#5E6D8C] mt-1">
            Manage only the study materials you have uploaded for your sessions.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#7D89A3] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search your materials..."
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

      {/* Materials Grid */}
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
                    {material.title || `${material.sessionTitle} Resource`}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#6B7A99] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-royal-600" />
                    {material.createdAt
                      ? new Date(material.createdAt).toLocaleDateString()
                      : "Published"}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {material.googleDriveLink && (
                    <a
                      href={material.googleDriveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-icebg border border-[#DCE8FA] text-royal-700 hover:bg-royal-50 text-xs font-bold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Google Drive Resource
                    </a>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMaterial(material);
                        setIsModalOpen(true);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-cream border border-[#EAE2D8] hover:border-royal-500 text-[#0C173B] text-xs font-bold transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMaterial(material._id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft py-14 px-6 text-center">
          <FolderOpen className="w-10 h-10 text-[#9AA6BF] mx-auto mb-3" />
          <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
            No materials uploaded yet
          </h3>
          <p className="text-sm text-[#5E6D8C] mt-1.5 max-w-md mx-auto">
            {searchTerm
              ? `No materials match "${searchTerm}".`
              : "Go to Upload Materials to attach resources to your approved sessions."}
          </p>
        </div>
      )}

      <UpdateMetarialModal
        isOpen={isModalOpen}
        tutor={selectedMaterial}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedMaterial(null);
        }}
        onSubmit={() => {
          refetchMaterials();
          setIsModalOpen(false);
        }}
      />
    </div>
  );
};

export default ViewMaterials;
