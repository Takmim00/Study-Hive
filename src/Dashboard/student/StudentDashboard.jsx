"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowRight,
  BookOpen,
  FilePlus2,
  FolderOpen,
  NotebookPen,
  Sparkles,
  Ticket,
} from "lucide-react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import RiveOwlMascot from "../../components/RiveOwlMascot";
import useAuth from "../../hook/useAuth";

const COLORS = ["#3B7BF8", "#F79806", "#10B981"];

const StudentDashboard = () => {
  const { user, loading } = useAuth();

  // 1. Fetch ONLY this student's booked sessions
  const { data: booked = [], isLoading: bookedLoading } = useQuery({
    queryKey: ["studentDashBooked", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/viewBooked?email=${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  // 2. Fetch ONLY this student's personal notes
  const { data: notes = [], isLoading: notesLoading } = useQuery({
    queryKey: ["studentDashNotes", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/veiwNotes?email=${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  const uniqueBookedCount = new Set(booked.map((b) => b.sessionId)).size;

  const statsArray = [
    {
      category: "Booked Passes",
      label: "My Booked Sessions",
      quantity: booked.length,
      sub: `${uniqueBookedCount} unique courses`,
      icon: Ticket,
      href: "/dashboard/viewBooked",
    },
    {
      category: "Personal Notes",
      label: "My Study Notes",
      quantity: notes.length,
      sub: "Saved in your workspace",
      icon: NotebookPen,
      href: "/dashboard/manageNotes",
    },
    {
      category: "Materials",
      label: "Unlocked Libraries",
      quantity: uniqueBookedCount,
      sub: "Tutor slides & Drive links",
      icon: FolderOpen,
      href: "/dashboard/studyMetarials",
    },
  ];

  if (loading || bookedLoading || notesLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Banner */}
      <div className="relative rounded-[28px] bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370] text-white p-7 sm:p-9 overflow-hidden shadow-card">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FFE082] text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Personal Learning Space
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Welcome back,{" "}
              <span className="text-[#FFC93C]">
                {user?.displayName || "Learner"}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#DCE9FF] mt-2 max-w-xl">
              Track your enrolled study passes, open unlocked tutor materials,
              and organize your personal notes in one calm workspace.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/course"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-honey-500 hover:bg-honey-600 text-[#0C173B] font-extrabold text-xs sm:text-sm shadow-md transition-transform hover:-translate-y-0.5"
              >
                <BookOpen className="w-4 h-4" />
                Explore Open Sessions
              </Link>
              <Link
                href="/dashboard/createNote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <FilePlus2 className="w-4 h-4" />
                Write a Note
              </Link>
            </div>
          </div>
          <div className="hidden sm:block shrink-0">
            <RiveOwlMascot
              variant="hero"
              className="w-28 h-auto drop-shadow-[0_12px_18px_rgba(2,14,54,0.45)]"
            />
          </div>
        </div>
      </div>

      {/* Personal Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statsArray.map((stat, index) => {
          const Icon = stat.icon;
          const color = COLORS[index % COLORS.length];
          return (
            <Link
              key={stat.category}
              href={stat.href}
              className="group rounded-[24px] bg-white border border-[#EAE2D8] p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#0C173B] mt-1.5">
                    {stat.quantity}
                  </p>
                  <p className="text-xs text-[#6B7A99] mt-1">{stat.sub}</p>
                </div>
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${color}18`, color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-dashed border-[#ECE6DC] flex items-center justify-between text-xs font-bold text-royal-600">
                <span>Open workspace</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Learning Activity Chart */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0C173B]">
              Your Learning Snapshot
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7A99]">
              Live count of your booked passes, notes, and unlocked session
              libraries.
            </p>
          </div>
          <Link
            href="/dashboard/viewBooked"
            className="text-xs font-bold text-royal-600 hover:underline inline-flex items-center gap-1"
          >
            View All Study Passes <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={statsArray}
              margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
              barSize={52}
            >
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#EAE2D8"
                vertical={false}
              />
              <XAxis
                dataKey="category"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#475573", fontSize: 13, fontWeight: 600 }}
              />
              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#7D89A3", fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: "#FBF7F4" }}
                contentStyle={{
                  backgroundColor: "#FDFBF9",
                  borderColor: "#EAE2D8",
                  borderRadius: "16px",
                }}
              />
              <Bar dataKey="quantity" radius={[14, 14, 4, 4]}>
                {statsArray.map((entry, idx) => (
                  <Cell key={entry.category} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
