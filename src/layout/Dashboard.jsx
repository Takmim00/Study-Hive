"use client";

import {
  BookOpen,
  FilePlus2,
  FolderOpen,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  NotebookPen,
  PlusCircle,
  Upload,
  UserCircle2,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import useAuth from "../hook/useAuth";
import useRole from "../hook/useRole";

const navSections = {
  admin: [
    {
      to: "/dashboard/adminDashboard",
      icon: LayoutDashboard,
      label: "Overview",
    },
    {
      to: "/dashboard/viewUsers",
      icon: Users,
      label: "All Users",
    },
    {
      to: "/dashboard/viewAllSessions",
      icon: ListChecks,
      label: "All Study Sessions",
    },
    {
      to: "/dashboard/viewAllMaterials",
      icon: FolderOpen,
      label: "All Materials",
    },
  ],
  tutor: [
    {
      to: "/dashboard/tutorDashboard",
      icon: LayoutDashboard,
      label: "Overview",
    },
    {
      to: "/dashboard/createStudy",
      icon: PlusCircle,
      label: "Create Session",
    },
    {
      to: "/dashboard/viewSession",
      icon: ListChecks,
      label: "My Study Sessions",
    },
    {
      to: "/dashboard/uploadMaterial",
      icon: Upload,
      label: "Upload Materials",
    },
    {
      to: "/dashboard/viewMaterials",
      icon: FolderOpen,
      label: "My Materials",
    },
  ],
  student: [
    {
      to: "/dashboard/studentDashboard",
      icon: LayoutDashboard,
      label: "Overview",
    },
    {
      to: "/dashboard/viewBooked",
      icon: BookOpen,
      label: "Booked Sessions",
    },
    {
      to: "/dashboard/createNote",
      icon: FilePlus2,
      label: "Create Note",
    },
    {
      to: "/dashboard/manageNotes",
      icon: NotebookPen,
      label: "Personal Notes",
    },
    {
      to: "/dashboard/studyMetarials",
      icon: FolderOpen,
      label: "Study Materials",
    },
  ],
  common: [
    { to: "/dashboard/profile", icon: UserCircle2, label: "My Profile" },
    { to: "/", icon: Home, label: "Back to Home" },
  ],
};

const Dashboard = ({ children }) => {
  const { user, logOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [role, isLoading] = useRole();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  const handleLogOut = () => {
    logOut()
      .then(() => {
        router.push("/");
      })
      .catch((err) => console.error(err));
  };

  const roleLabel = role
    ? `${role.charAt(0).toUpperCase()}${role.slice(1)}`
    : "Member";

  return (
    <div className="min-h-screen bg-cream text-[#0C173B] flex flex-col lg:flex-row">
      {/* Mobile Top Bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-[#FDFBF9]/95 backdrop-blur-md border-b border-[#EAE2D8] px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/studyHive-logo.svg"
            alt="StudyHive"
            className="w-9 h-9 object-contain"
          />
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-[#0C173B]">Study</span>
            <span className="text-honey-500">Hive</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          aria-label="Toggle dashboard menu"
          className="p-2 rounded-xl bg-white border border-[#EAE2D8] text-[#0C173B] shadow-sm"
        >
          {isSidebarOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 shrink-0 bg-[#FDFBF9] border-r border-[#EAE2D8] flex flex-col transition-transform duration-300 ease-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-[#EFE9DF]">
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.01]"
          >
            <img
              src="/studyHive-logo.svg"
              alt="StudyHive Logo"
              className="w-10 h-10 object-contain drop-shadow-[0_4px_10px_rgba(247,152,6,0.2)] transition-transform duration-300 group-hover:-rotate-3"
            />
            <span className="font-display text-[22px] font-extrabold tracking-tight leading-none">
              <span className="text-[#0C173B]">Study</span>
              <span className="text-honey-500">Hive</span>
            </span>
          </Link>

          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-honey-500" />
            {roleLabel} Workspace
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
          <div>
            <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[#8492AD]">
              Main Menu
            </p>
            <ul className="space-y-1">
              {navSections[role]?.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      href={item.to}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-royal-600 text-white shadow-[0_10px_22px_-8px_rgba(59,123,248,0.55)]"
                          : "text-[#3A4664] hover:bg-[#FDF0DC]/70 hover:text-[#0C173B] hover:translate-x-0.5"
                      }`}
                    >
                      <Icon
                        className={`w-[18px] h-[18px] shrink-0 ${
                          isActive
                            ? "text-white"
                            : "text-[#7D89A3] group-hover:text-honey-600"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[#8492AD]">
              General
            </p>
            <ul className="space-y-1">
              {navSections.common.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      href={item.to}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-royal-600 text-white shadow-[0_10px_22px_-8px_rgba(59,123,248,0.55)]"
                          : "text-[#3A4664] hover:bg-[#FDF0DC]/70 hover:text-[#0C173B] hover:translate-x-0.5"
                      }`}
                    >
                      <Icon
                        className={`w-[18px] h-[18px] shrink-0 ${
                          isActive
                            ? "text-white"
                            : "text-[#7D89A3] group-hover:text-honey-600"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* User Profile & Logout Footer */}
        <div className="p-4 border-t border-[#EFE9DF] space-y-3 bg-white/60">
          {user && (
            <div className="flex items-center gap-3 px-2 py-1">
              <img
                src={
                  user?.photoURL ||
                  "https://api.dicebear.com/7.x/initials/svg?seed=" +
                    encodeURIComponent(user?.displayName || "User")
                }
                alt={user?.displayName || "User"}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-[#EAE2D8]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#0C173B] truncate">
                  {user?.displayName || "User"}
                </p>
                <p className="text-[11px] text-[#7D89A3] truncate">
                  {user?.email}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto animate-fade-up">{children}</div>
      </main>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#0C173B]/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
