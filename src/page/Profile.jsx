"use client";

import {
  BadgeCheck,
  Fingerprint,
  Mail,
  ShieldAlert,
  ShieldCheck,
  User2,
} from "lucide-react";
import useAuth from "../hook/useAuth";
import useRole from "../hook/useRole";

const Profile = () => {
  const { user, loading } = useAuth();
  const [role, isLoading] = useRole();

  if (loading || isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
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

      {/* Main Profile Banner Card */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft overflow-hidden">
        <div className="relative h-36 bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370]">
          {/* Avatar */}
          <div className="absolute left-7 -bottom-12">
            <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-icebg shadow-md flex items-center justify-center">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User"}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User2 className="w-10 h-10 text-royal-600" />
              )}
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
          <h2 className="font-display text-2xl font-extrabold text-[#0C173B]">
            {user?.displayName || "StudyHive Member"}
          </h2>
          <p className="text-sm text-[#6B7A99] mt-0.5">{user?.email}</p>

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
              {user?.displayName || "Not provided"}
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
