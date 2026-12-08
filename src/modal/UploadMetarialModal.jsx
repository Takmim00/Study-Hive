"use client";

import { CloudUpload, Image as ImageIcon, Link2, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import useAxiosPublic from "../hook/useAxiosPublic";
import useAxiosSecure from "../hook/useAxiosSecure";

const image_hosting_key = process.env.NEXT_PUBLIC_IMAGE_API;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;
const DEFAULT_MATERIAL_COVER =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80";

const UploadMetarialModal = ({ isOpen, onClose, onSubmit, tutor }) => {
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const [title, setTitle] = useState("");
  const [materialImage, setMaterialImage] = useState(null);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [googleDriveLink, setGoogleDriveLink] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen || !tutor) return null;

  const handleFileChange = (file) => {
    if (!file) return;
    setMaterialImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreviewImage(reader.result);
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setTitle("");
    setMaterialImage(null);
    setImageUrlInput("");
    setGoogleDriveLink("");
    setPreviewImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!googleDriveLink.trim() && !materialImage && !imageUrlInput.trim()) {
      toast.error("Please provide a Google Drive link or a cover image.");
      return;
    }

    setIsUploading(true);
    try {
      let materialImageUrl = imageUrlInput.trim() || DEFAULT_MATERIAL_COVER;

      if (materialImage && image_hosting_key) {
        const imageFile = new FormData();
        imageFile.append("image", materialImage);
        const imageRes = await axiosPublic.post(image_hosting_api, imageFile, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (imageRes.data?.success) {
          materialImageUrl = imageRes.data.data.display_url;
        }
      }

      const materialData = {
        title: title.trim() || `${tutor.sessionTitle} Study Pack`,
        sessionId: tutor._id,
        sessionTitle: tutor.sessionTitle,
        email: tutor.email,
        tutorEmail: tutor.email,
        materialImage: materialImageUrl,
        googleDriveLink: googleDriveLink.trim(),
        createdAt: new Date().toISOString(),
      };

      // axiosSecure already uses baseURL: "/api"
      const res = await axiosSecure.post("/metarial", materialData);
      if (res.data?.insertedId) {
        toast.success("Study material uploaded successfully!");
        onSubmit?.(materialData);
        resetForm();
        onClose();
      } else {
        toast.error("Could not save material. Please try again.");
      }
    } catch (error) {
      toast.error(error?.message || "Failed to upload material.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-[#FDFBF9] border border-[#EAE2D8] rounded-[28px] shadow-2xl relative max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0842B4] to-[#0C173B] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#FDE68A] uppercase tracking-wider">
              Tutor Resource Studio
            </p>
            <h3 className="font-display text-xl font-extrabold mt-0.5">
              Upload Study Material
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Session Info Pill */}
        <div className="px-6 py-3.5 bg-icebg border-b border-[#DCE8FA] text-xs text-[#3A4664] flex items-center justify-between gap-2">
          <span className="font-bold text-[#0C173B] truncate">
            Session: {tutor.sessionTitle}
          </span>
          <span className="font-mono text-[11px] text-[#6B7A99] shrink-0">
            {tutor.email}
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Material Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Week 1 Lecture Slides & Practice Sheet"
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Google Drive / Resource Link
            </label>
            <div className="relative">
              <Link2 className="w-4 h-4 text-[#7D89A3] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                required
                placeholder="https://drive.google.com/file/d/..."
                value={googleDriveLink}
                onChange={(e) => setGoogleDriveLink(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Cover Image URL (Optional) or Upload File
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B] mb-2.5 focus:outline-none focus:ring-2 focus:ring-royal-500/30"
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#DFD8CC] hover:border-royal-500 rounded-2xl p-4 text-center cursor-pointer bg-white transition-colors"
            >
              {previewImage ? (
                <div className="flex items-center gap-3 justify-center">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#0C173B] truncate max-w-[180px]">
                      {materialImage?.name}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMaterialImage(null);
                        setPreviewImage(null);
                      }}
                      className="text-[11px] font-bold text-red-600 hover:underline mt-0.5"
                    >
                      Remove file
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#5E6D8C]">
                  <ImageIcon className="w-4 h-4 text-royal-600" />
                  <span>Click to upload preview image (optional)</span>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange(e.target.files?.[0])}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isUploading}
            className="w-full h-11 rounded-full bg-royal-600 hover:bg-royal-700 disabled:bg-royal-400 text-white text-sm font-bold shadow-soft transition-colors inline-flex items-center justify-center gap-2"
          >
            <CloudUpload className="w-4 h-4" />
            {isUploading ? "Uploading..." : "Publish Material"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadMetarialModal;
