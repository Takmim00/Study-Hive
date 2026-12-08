"use client";

import { Calendar, Clock, Image as ImageIcon, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hook/useAuth";
import useAxiosPublic from "../../hook/useAxiosPublic";
import useAxiosSecure from "../../hook/useAxiosSecure";
import useRole from "../../hook/useRole";

const image_hosting_key = process.env.NEXT_PUBLIC_IMAGE_API;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;
const DEFAULT_SESSION_COVER =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85";

const categoryOptions = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Computer Science",
  "English & Literature",
  "Economics",
  "Business Studies",
  "Art & Design",
  "Other",
];

const CreateStudy = () => {
  const [role] = useRole();
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const router = useRouter();
  const [previewImage, setPreviewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    sessionTitle: "",
    name: user?.displayName || "",
    email: user?.email || "",
    sessionDescription: "",
    sessionImageFile: null,
    sessionImageUrl: "",
    category: "Computer Science",
    registrationStartDate: new Date().toISOString().slice(0, 10),
    registrationEndDate: "2027-08-30",
    classStartTime: "10:00",
    classEndTime: "12:00",
    sessionDuration: 2,
    registrationFee: 0,
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.displayName || prev.name,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormData((prev) => ({ ...prev, sessionImageFile: file }));
    const reader = new FileReader();
    reader.onloadend = () => setPreviewImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let imageUrl = formData.sessionImageUrl.trim() || DEFAULT_SESSION_COVER;

      if (formData.sessionImageFile && image_hosting_key) {
        const fd = new FormData();
        fd.append("image", formData.sessionImageFile);
        const imageRes = await axiosPublic.post(image_hosting_api, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (imageRes.data?.success) {
          imageUrl = imageRes.data.data.display_url;
        }
      }

      const payload = {
        sessionTitle: formData.sessionTitle.trim(),
        name: formData.name || user?.displayName || "StudyHive Tutor",
        email: formData.email || user?.email,
        sessionDescription: formData.sessionDescription.trim(),
        sessionImage: imageUrl,
        category: formData.category,
        registrationStartDate: formData.registrationStartDate,
        registrationEndDate: formData.registrationEndDate,
        classStartTime: formData.classStartTime,
        classEndTime: formData.classEndTime,
        sessionDuration: Number.parseFloat(formData.sessionDuration) || 1,
        registrationFee: 0,
        status: "Pending",
        role: role || "tutor",
        createdAt: new Date().toISOString(),
      };

      // axiosSecure baseURL is "/api"
      const res = await axiosSecure.post("/tutors", payload);
      if (res.data?.insertedId) {
        toast.success("Study session submitted for admin approval!");
        router.push("/dashboard/viewSession");
      } else {
        toast.error("Could not create session. Please try again.");
      }
    } catch (err) {
      toast.error(err?.message || "Failed to create study session.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <div>
        <p
          style={{
            fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
          }}
          className="text-2xl text-honey-500"
        >
          Share your expertise
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
          Create a Study Session
        </h1>
        <p className="text-sm text-[#5E6D8C] mt-1">
          Submit a new session for admin review. Once approved, students can
          book and access your materials.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-8 space-y-6"
      >
        {/* Basic Info */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Session Title *
            </label>
            <input
              type="text"
              name="sessionTitle"
              required
              value={formData.sessionTitle}
              onChange={handleChange}
              placeholder="e.g., Quantum Mechanics Fundamentals"
              className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tutor Readonly */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Tutor Name
            </label>
            <input
              type="text"
              value={formData.name}
              readOnly
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F2EC] border border-[#E6DFD5] text-sm text-[#6B7A99] cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Tutor Email
            </label>
            <input
              type="email"
              value={formData.email}
              readOnly
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F2EC] border border-[#E6DFD5] text-sm text-[#6B7A99] cursor-not-allowed"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-[#475573] mb-1.5">
            Session Description *
          </label>
          <textarea
            name="sessionDescription"
            required
            rows={4}
            value={formData.sessionDescription}
            onChange={handleChange}
            placeholder="Describe what students will learn, prerequisites, and key takeaways..."
            className="w-full px-4 py-3 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-500"
          />
        </div>

        {/* Dates & Times */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-royal-600" /> Reg. Start *
            </label>
            <input
              type="date"
              name="registrationStartDate"
              required
              value={formData.registrationStartDate}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-royal-600" /> Reg. End *
            </label>
            <input
              type="date"
              name="registrationEndDate"
              required
              value={formData.registrationEndDate}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-honey-500" /> Class Start *
            </label>
            <input
              type="time"
              name="classStartTime"
              required
              value={formData.classStartTime}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-honey-500" /> Class End *
            </label>
            <input
              type="time"
              name="classEndTime"
              required
              value={formData.classEndTime}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B]"
            />
          </div>
        </div>

        {/* Duration & Cover Image */}
        <div className="grid sm:grid-cols-2 gap-5 items-start">
          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Duration (Hours) *
            </label>
            <input
              type="number"
              name="sessionDuration"
              min="1"
              step="0.5"
              required
              value={formData.sessionDuration}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B]"
            />
            <p className="text-[11px] text-[#7D89A3] mt-1.5">
              Registration fee is set by an Admin upon approval (defaults to
              Free).
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#475573] mb-1.5">
              Cover Image URL (Optional)
            </label>
            <input
              type="url"
              name="sessionImageUrl"
              value={formData.sessionImageUrl}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B] mb-2"
            />
            <label className="inline-flex items-center gap-2 text-xs font-bold text-royal-600 cursor-pointer hover:underline">
              <ImageIcon className="w-4 h-4" />
              <span>Or upload image file</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {previewImage && (
              <img
                src={previewImage}
                alt="Session preview"
                className="mt-2 h-24 w-40 object-cover rounded-xl border border-[#EAE2D8]"
              />
            )}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-royal-600 hover:bg-royal-700 disabled:bg-royal-400 text-white text-sm font-bold shadow-soft transition-all hover:-translate-y-0.5"
          >
            <PlusCircle className="w-4 h-4" />
            {isSubmitting ? "Submitting..." : "Create Study Session"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStudy;
