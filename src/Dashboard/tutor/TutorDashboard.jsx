"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  AlertTriangle,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  FolderOpen,
  LayoutDashboard,
  MessageSquareWarning,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import useAuth from "../../hook/useAuth";
import useAxiosSecure from "../../hook/useAxiosSecure";

const COLORS = ["#3B7BF8", "#F79806", "#0C173B"];

const monthlyData = [
  { name: "Jan", sessions: 12, materials: 8 },
  { name: "Feb", sessions: 19, materials: 10 },
  { name: "Mar", sessions: 15, materials: 12 },
  { name: "Apr", sessions: 21, materials: 15 },
  { name: "May", sessions: 25, materials: 18 },
  { name: "Jun", sessions: 30, materials: 20 },
];

const TutorDashboard = () => {
  const [sessionsWithRejects, setSessionsWithRejects] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRejection, setSelectedRejection] = useState(null);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: stats = {}, isLoading: statsLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin-stats");
      return res.data || {};
    },
  });

  const { data: reject = [], isLoading: rejectLoading } = useQuery({
    queryKey: ["reject"],
    queryFn: async () => {
      const { data } = await axios.get("/api/rejects");
      return Array.isArray(data) ? data : [];
    },
  });

  const { data: tutors = [], isLoading: tutorsLoading } = useQuery({
    queryKey: ["tutors"],
    queryFn: async () => {
      const { data } = await axios.get("/api/tutors");
      return Array.isArray(data) ? data : [];
    },
  });

  useEffect(() => {
    if (reject.length > 0 && tutors.length > 0) {
      const merged = reject.map((rejection) => ({
        ...rejection,
        tutor: tutors.find((t) => t._id === rejection.sessionId) || null,
      }));
      setSessionsWithRejects(merged);
    }
  }, [reject, tutors]);

  const statsArray = [
    { category: "Users", label: "Total Users", quantity: stats.user || 0, icon: Users },
    { category: "Booked", label: "Booked Sessions", quantity: stats.booked || 0, icon: CalendarCheck },
    { category: "Materials", label: "Study Materials", quantity: stats.metarials || 0, icon: FolderOpen },
  ];

  const sessionStatusData = [
    { name: "Approved", value: tutors.filter((t) => t.status === "Approved").length || 1 },
    { name: "Pending", value: tutors.filter((t) => t.status === "Pending").length || 1 },
    { name: "Rejected", value: sessionsWithRejects.length || 0 },
  ];

  if (statsLoading || rejectLoading || tutorsLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative rounded-[28px] bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370] text-white p-7 sm:p-9 overflow-hidden shadow-card">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FFE082] text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Active Tutor Workspace
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Welcome back,{" "}
              <span className="text-[#FFC93C]">
                {user?.displayName || "Tutor"}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#DCE9FF] mt-2 max-w-xl">
              Manage your live study sessions, upload helpful resources, and
              review admin feedback in one calm dashboard.
            </p>
          </div>
          <img
            src="/images/owl-mascot.png"
            alt="StudyHive Owl"
            className="hidden sm:block w-24 h-auto object-contain animate-float-slow shrink-0"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "overview", label: "Overview", icon: LayoutDashboard },
          { id: "sessions", label: "Sessions", icon: BookOpen },
          { id: "feedback", label: `Feedback (${sessionsWithRejects.length})`, icon: MessageSquareWarning },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                active
                  ? "bg-royal-600 text-white shadow-soft"
                  : "bg-white border border-[#EAE2D8] text-[#3A4664] hover:border-royal-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statsArray.map((stat, idx) => {
          const Icon = stat.icon;
          const color = COLORS[idx % COLORS.length];
          return (
            <div
              key={stat.category}
              className="rounded-[24px] bg-white border border-[#EAE2D8] p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#0C173B] mt-1.5">
                    {stat.quantity}
                  </p>
                </div>
                <div
                  className="w-13 h-13 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${color}18`, color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 h-1.5 w-full rounded-full bg-cream overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${62 + idx * 10}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
            <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-5">
              Monthly Teaching Activity
            </h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="tutorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B7BF8" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#3B7BF8" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="tutorMaterials" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F79806" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#F79806" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" stroke="#EAE2D8" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#6B7A99", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6B7A99", fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="sessions" stroke="#3B7BF8" strokeWidth={2.5} fill="url(#tutorSessions)" />
                  <Area type="monotone" dataKey="materials" stroke="#F79806" strokeWidth={2.5} fill="url(#tutorMaterials)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
            <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-4">
              Session Status
            </h3>
            <div className="w-full h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sessionStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {sessionStatusData.map((entry, idx) => (
                      <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3 text-center">
              {sessionStatusData.map((s, idx) => (
                <div key={s.name} className="rounded-xl bg-cream p-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full mb-1"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <p className="text-[11px] font-semibold text-[#6B7A99]">{s.name}</p>
                  <p className="font-display text-sm font-extrabold text-[#0C173B]">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "sessions" && (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7 space-y-6">
          <h3 className="font-display text-lg font-extrabold text-[#0C173B]">
            Session Statistics &amp; Recent Classes
          </h3>
          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statsArray} barSize={50}>
                <CartesianGrid strokeDasharray="4 4" stroke="#EAE2D8" vertical={false} />
                <XAxis dataKey="category" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="quantity" radius={[12, 12, 4, 4]}>
                  {statsArray.map((entry, idx) => (
                    <Cell key={entry.category} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === "feedback" && (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
          <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-5">
            Admin Feedback &amp; Rejections
          </h3>
          {sessionsWithRejects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sessionsWithRejects.map((item) => (
                <div
                  key={item._id}
                  onClick={() => setSelectedRejection(item)}
                  className="cursor-pointer rounded-2xl bg-cream/60 border border-[#EAE2D8] p-5 hover:shadow-card transition-all space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-sm font-bold text-[#0C173B] truncate">
                        {item.tutor?.sessionTitle || "Session"}
                      </h4>
                      <p className="text-xs text-[#6B7A99] truncate">
                        {item.tutor?.name || "Tutor"}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-red-700 bg-red-50 rounded-xl px-3 py-2">
                    {item.rejectionReason}
                  </p>
                  <p className="text-xs text-[#475573] line-clamp-2">
                    {item.feedback}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <p className="font-display text-lg font-extrabold text-[#0C173B]">
                No Rejection Feedback
              </p>
              <p className="text-sm text-[#6B7A99] mt-1">
                All of your study sessions are in great standing!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Feedback Modal */}
      {selectedRejection && (
        <div className="fixed inset-0 bg-[#0C173B]/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-2xl p-6 sm:p-7 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
                Feedback Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedRejection(null)}
                className="p-1.5 rounded-full hover:bg-cream text-[#6B7A99]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-bold uppercase text-[#7D89A3]">Reason</p>
                <p className="mt-1 p-3 rounded-xl bg-red-50 text-red-700 font-semibold">
                  {selectedRejection.rejectionReason}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#7D89A3]">Notes</p>
                <p className="mt-1 p-3 rounded-xl bg-cream text-[#3A4664]">
                  {selectedRejection.feedback}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedRejection(null)}
              className="w-full h-11 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-sm font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorDashboard;
