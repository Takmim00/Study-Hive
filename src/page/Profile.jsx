"use client";

import axios from "axios";
import {
  BadgeCheck,
  Check,
  Fingerprint,
  Mail,
  Pencil,
  ShieldAlert,
  ShieldCheck,
  User2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import UserAvatar from "../components/shared/UserAvatar";
import useAuth from "../hook/useAuth";
import useRole from "../hook/useRole";

const Profile = () => {
  const { user, loading, updateUserProfile } = useAuth();
  const [role, isLoading] = useRole();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [photoURL, setPhotoURL] = useState("");

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || "");
      setPhotoURL(user.photoURL || "");
    }
  }, [user]);

  if (loading || isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!displayName.trim()) {
      toast.error("Display name cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      await updateUserProfile(displayName.trim(), photoURL.trim());
      await axios.patch("/api/users", {
        email: user.email,
        name: displayName.trim(),
        photo: photoURL.trim(),
      });
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (err) {
      toast.error(err?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p
            style={{
              fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
            }}
            className="text-2xl text-honey-500"
          >
            Account settings
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
            My Profile
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setIsEditing((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#EAE2D8] hover:border-royal-500 text-sm font-bold text-[#0C173B] shadow-soft transition-colors self-start"
        >
          {isEditing ? (
            <>
              <X className="w-4 h-4 text-red-500" />
              Cancel Edit
            </>
          ) : (
            <>
              <Pencil className="w-4 h-4 text-royal-600" />
              Edit Profile
            </>
          )}
        </button>
      </div>

      {/* Main Profile Banner Card */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft overflow-hidden">
        <div className="relative h-36 bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370]">
          {/* Avatar */}
          <div className="absolute left-7 -bottom-12">
            <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-icebg shadow-md flex items-center justify-center">
              <UserAvatar
                src={photoURL || user?.photoURL}
                name={displayName || user?.displayName}
                email={user?.email}
                sizeClass="w-full h-full"
                textClass="text-3xl"
              />
            </div>
          </div>

          {/* Role Badge */}
          <div className="absolute right-6 bottom-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs font-extrabold uppercase tracking-wide shadow-sm">
              <BadgeCheck className="w-3.5 h-3.5" />
              {role || "Member"}
            </span>
          </div>
        </div>

        <div className="pt-16 pb-7 px-7">
          {isEditing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
              <div>
                <label className="block text-xs font-bold text-[#475573] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm font-semibold text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#475573] mb-1.5">
                  Profile Photo URL (leave blank for initials badge)
                </label>
                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream/60 border border-[#E2DCD2] text-sm text-[#0C173B] focus:outline-none focus:ring-2 focus:ring-royal-500/30"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-royal-600 hover:bg-royal-700 disabled:bg-royal-400 text-white text-sm font-bold shadow-soft transition-colors"
              >
                <Check className="w-4 h-4" />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          ) : (
            <>
              <h2 className="font-display text-2xl font-extrabold text-[#0C173B]">
                {displayName || user?.displayName || "StudyHive Member"}
              </h2>
              <p className="text-sm text-[#6B7A99] mt-0.5">{user?.email}</p>
            </>
          )}

          <div className="mt-5 pt-5 border-t border-dashed border-[#E2DCD2]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3] mb-1.5 flex items-center gap-1.5">
              <Fingerprint className="w-3.5 h-3.5 text-royal-600" />
              User ID
            </p>
            <div className="font-mono text-xs sm:text-sm text-[#0C173B] bg-cream border border-[#EAE2D8] px-4 py-2.5 rounded-xl break-all">
              {user?.uid || "N/A"}
            </div>
          </div>
        </div>
      </div>

      {/* Account Information Grid */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-7">
        <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-5">
          Account Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-cream/70 border border-[#EAE2D8] p-4">
            <p className="text-xs font-bold text-[#7D89A3] mb-1 flex items-center gap-1.5">
              <User2 className="w-3.5 h-3.5 text-royal-600" />
              Full Name
            </p>
            <p className="text-sm font-bold text-[#0C173B]">
              {displayName || user?.displayName || "Not provided"}
            </p>
          </div>

          <div className="rounded-2xl bg-cream/70 border border-[#EAE2D8] p-4">
            <p className="text-xs font-bold text-[#7D89A3] mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-royal-600" />
              Email Address
            </p>
            <p className="text-sm font-bold text-[#0C173B] truncate">
              {user?.email || "Not provided"}
            </p>
          </div>

          <div className="rounded-2xl bg-cream/70 border border-[#EAE2D8] p-4">
            <p className="text-xs font-bold text-[#7D89A3] mb-1 flex items-center gap-1.5">
              <BadgeCheck className="w-3.5 h-3.5 text-honey-500" />
              Account Type
            </p>
            <p className="text-sm font-bold text-[#0C173B] capitalize">
              {role || "Student"}
            </p>
          </div>

          <div className="rounded-2xl bg-cream/70 border border-[#EAE2D8] p-4">
            <p className="text-xs font-bold text-[#7D89A3] mb-1">
              Email Verification
            </p>
            <p className="text-sm font-bold flex items-center gap-1.5">
              {user?.emailVerified ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-700">Verified</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 text-honey-500" />
                  <span className="text-[#B86A00]">Not Verified</span>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
