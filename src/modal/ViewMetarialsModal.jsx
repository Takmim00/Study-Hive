"use client";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Download, ExternalLink, FolderOpen, X } from "lucide-react";
import { Fragment } from "react";

const FALLBACK_MAT_IMG =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80";

const ViewMaterialsModal = ({
  isOpen,
  onClose,
  materialData = [],
  isLoading = false,
  sessionTitle = "Study Session",
}) => {
  const handleDownload = async (url, filename) => {
    if (!url) return;
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename || "study-material.jpg";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-250"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-[#041046]/65 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-250"
              enterFrom="opacity-0 scale-95 translate-y-3"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95 translate-y-3"
            >
              <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-[30px] bg-[#FDFBF9] border border-[#EAE2D8] shadow-2xl transition-all">
                {/* Header */}
                <div className="bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#0C173B] px-6 py-5 flex items-center justify-between gap-4 text-white">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                      <FolderOpen className="w-5 h-5 text-[#FDE68A]" />
                    </div>
                    <div className="min-w-0">
                      <DialogTitle className="font-display text-lg sm:text-xl font-extrabold truncate">
                        {sessionTitle} — Materials
                      </DialogTitle>
                      <p className="text-xs text-white/75">
                        {materialData.length}{" "}
                        {materialData.length === 1 ? "resource" : "resources"}{" "}
                        shared by your tutor
                      </p>
                    </div>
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

                {/* Body */}
                <div className="p-6 max-h-[70vh] overflow-y-auto">
                  {isLoading ? (
                    <div className="py-12 flex justify-center">
                      <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
                    </div>
                  ) : materialData.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {materialData.map((item, i) => (
                        <div
                          key={item._id || i}
                          className="rounded-2xl bg-white border border-[#EAE2D8] overflow-hidden shadow-soft flex flex-col"
                        >
                          <div className="relative h-40 bg-icebg overflow-hidden">
                            <img
                              src={item.materialImage || FALLBACK_MAT_IMG}
                              alt={item.title || `Material ${i + 1}`}
                              onError={(e) => {
                                e.currentTarget.src = FALLBACK_MAT_IMG;
                              }}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0C173B]/85 text-white text-[11px] font-bold">
                              Resource #{i + 1}
                            </span>
                          </div>
                          <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                            <div>
                              <h4 className="font-display text-base font-extrabold text-[#0C173B]">
                                {item.title || `Study Material #${i + 1}`}
                              </h4>
                              {item.tutorEmail && (
                                <p className="text-xs text-[#6B7A99] mt-0.5 truncate">
                                  Shared by {item.tutorEmail}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                              {item.googleDriveLink && (
                                <a
                                  href={item.googleDriveLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  Open Drive
                                </a>
                              )}
                              {item.materialImage && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDownload(
                                      item.materialImage,
                                      `studyhive-material-${i + 1}.jpg`
                                    )
                                  }
                                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-cream border border-[#EAE2D8] hover:border-royal-500 text-[#0C173B] text-xs font-bold transition-colors"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  Save
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center">
                      <FolderOpen className="w-10 h-10 text-[#9AA6BF] mx-auto mb-3" />
                      <h3 className="font-display text-lg font-extrabold text-[#0C173B]">
                        No materials uploaded yet
                      </h3>
                      <p className="text-sm text-[#5E6D8C] mt-1">
                        Your tutor hasn&apos;t uploaded study resources for this
                        session yet.
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-white border-t border-[#EFE9DF] flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-full bg-[#0C173B] hover:bg-[#192854] text-white text-xs font-bold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ViewMaterialsModal;
