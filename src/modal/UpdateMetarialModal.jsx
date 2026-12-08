"use client";

import axios from "axios";
import { Check, Link2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const UpdateMetarialModal = ({ isOpen, onClose, onSubmit, tutor }) => {
  const [title, setTitle] = useState("");
  const [googleDriveLink, setGoogleDriveLink] = useState("");
  const [materialImage, setMaterialImage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (tutor) {
      setTitle(tutor.title || "");
      setGoogleDriveLink(tutor.googleDriveLink || "");
      setMaterialImage(tutor.materialImage || "");
    }
  }, [tutor]);

  if (!isOpen || !tutor) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await axios.patch(`/api/updateMetarials/${tutor._id}`, {
        title: title.trim() || tutor.sessionTitle,
        googleDriveLink: googleDriveLink.trim(),
        materialImage: materialImage.trim(),
      });
      if (data.modifiedCount > 0 || data.matchedCount > 0) {
        toast.success("Material updated successfully!");
        onSubmit?.();
        onClose();
      }
    } catch {
      toast.error("Failed to update material.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-[#FDFBF9] border border-[#EAE2D8] rounded-[28px] shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-gradient-to-r from-[#0842B4] to-[#0C173B] px-6 py-4 text-white flex items-center justify-between">
          <h3 className="font-display text-lg font-extrabold">
            Update Study Material
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/15 hover:bg-white/25"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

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
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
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
                value={googleDriveLink}
                onChange={(e) => setGoogleDriveLink(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Cover Image URL
            </label>
            <input
              type="url"
              value={materialImage}
              onChange={(e) => setMaterialImage(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E2DCD2] text-sm text-[#0C173B]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-[#EAE2D8] text-xs font-bold text-[#5E6D8C]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold"
            >
              <Check className="w-3.5 h-3.5" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateMetarialModal;
