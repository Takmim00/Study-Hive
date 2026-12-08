"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  DollarSign,
  FolderOpen,
  LayoutDashboard,
  MessageSquareWarning,
  PlusCircle,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import UserAvatar from "../../components/shared/UserAvatar";
import useAuth from "../../hook/useAuth";

const COLORS = ["#10B981", "#F79806", "#EF4444"];

const TutorDashboard = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRejection, setSelectedRejection] = useState(null);

  // 1. Fetch ONLY this tutor's sessions
  const { data: mySessions = [], isLoading: sessionsLoading } = useQuery({
    queryKey: ["tutorMySessions", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/veiwSession/${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  // 2. Fetch ONLY bookings for this tutor's sessions
  const { data: myBookings = [], isLoading: bookingsLoading } = useQuery({
    queryKey: ["tutorMyBookings", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/tutor-bookings/${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  // 3. Fetch ONLY materials uploaded by this tutor
  const { data: myMaterials = [], isLoading: materialsLoading } = useQuery({
    queryKey: ["tutorMyMaterials", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get(
        `/api/veiwMetarial?email=${encodeURIComponent(user.email)}`
      );
      return Array.isArray(data) ? data : [];
    },
  });

  // 4. Fetch rejections and strictly filter to THIS tutor's email
  const { data: allRejects = [], isLoading: rejectsLoading } = useQuery({
    queryKey: ["tutorMyRejects", user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axios.get("/api/rejects");
      return Array.isArray(data) ? data : [];
    },
  });

  const myRejects = useMemo(() => {
    const mySessionIds = new Set(mySessions.map((s) => s._id));
    return allRejects
      .filter(
        (r) => r.tutorEmail === user?.email || mySessionIds.has(r.sessionId)
      )
      .map((r) => ({
        ...r,
        session: mySessions.find((s) => s._id === r.sessionId) || null,
      }));
  }, [allRejects, mySessions, user?.email]);

  const totalEarnings = useMemo(
    () =>
      myBookings.reduce(
        (sum, b) => sum + (Number.parseFloat(b.registrationFee) || 0),
        0
      ),
    [myBookings]
  );

  const sessionStatusData = useMemo(
    () => [
      {
        name: "Approved",
        value: mySessions.filter((s) => s.status === "Approved").length,
      },
      {
        name: "Pending",
        value: mySessions.filter((s) => s.status === "Pending").length,
      },
      {
        name: "Rejected",
        value: mySessions.filter((s) => s.status === "Rejected").length,
      },
    ],
    [mySessions]
  );

  const perSessionEnrollData = useMemo(() => {
    return mySessions.slice(0, 6).map((s) => ({
      name:
        s.sessionTitle?.length > 14
          ? `${s.sessionTitle.slice(0, 14)}…`
          : s.sessionTitle || "Session",
      students: myBookings.filter((b) => b.sessionId === s._id).length,
    }));
  }, [mySessions, myBookings]);

  if (
    loading ||
    sessionsLoading ||
    bookingsLoading ||
    materialsLoading ||
    rejectsLoading
  ) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 rounded-full border-4 border-royal-100 border-t-royal-600 animate-spin" />
      </div>
    );
  }

  const statCards = [
    {
      label: "My Sessions",
      value: mySessions.length,
      sub: `${sessionStatusData[0].value} approved`,
      icon: BookOpen,
      color: "#3B7BF8",
    },
    {
      label: "Enrolled Students",
      value: myBookings.length,
      sub: "Across your classes",
      icon: Users,
      color: "#F79806",
    },
    {
      label: "Est. Earnings",
      value: `$${totalEarnings.toFixed(0)}`,
      sub: "From paid bookings",
      icon: DollarSign,
      color: "#10B981",
    },
    {
      label: "My Materials",
      value: myMaterials.length,
      sub: "Shared resources",
      icon: FolderOpen,
      color: "#0C173B",
    },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Banner */}
      <div className="relative rounded-[28px] bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370] text-white p-7 sm:p-9 overflow-hidden shadow-card">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FFE082] text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Personal Tutor Studio
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Welcome back,{" "}
              <span className="text-[#FFC93C]">
                {user?.displayName || "Tutor"}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#DCE9FF] mt-2 max-w-xl">
              Track your own classes, enrolled students, earnings, study
              materials, and admin review feedback all in one place.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/dashboard/createStudy"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-honey-500 hover:bg-honey-600 text-[#0C173B] font-extrabold text-sm shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" />
              Create Session
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "overview", label: "Overview", icon: LayoutDashboard },
          {
            id: "students",
            label: `Enrolled Students (${myBookings.length})`,
            icon: Users,
          },
          {
            id: "feedback",
            label: `Admin Feedback (${myRejects.length})`,
            icon: MessageSquareWarning,
          },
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

      {/* Personal Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-[24px] bg-white border border-[#EAE2D8] p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7D89A3]">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#0C173B] mt-1.5">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#6B7A99] mt-1">{stat.sub}</p>
                </div>
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: `${stat.color}18`,
                    color: stat.color,
                  }}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tab 1: Overview Charts */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
            <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-5">
              Enrollments by Your Sessions
            </h3>
            {perSessionEnrollData.length > 0 ? (
              <div className="w-full h-[270px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={perSessionEnrollData} barSize={42}>
                    <CartesianGrid
                      strokeDasharray="4 4"
                      stroke="#EAE2D8"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7A99", fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6B7A99", fontSize: 12 }}
                    />
                    <Tooltip />
                    <Bar
                      dataKey="students"
                      fill="#3B7BF8"
                      radius={[10, 10, 4, 4]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-sm text-[#5E6D8C]">
                  Create your first study session to see student enrollment
                  analytics here.
                </p>
                <Link
                  href="/dashboard/createStudy"
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-600 text-white text-xs font-bold"
                >
                  <PlusCircle className="w-4 h-4" />
                  Create Study Session
                </Link>
              </div>
            )}
          </div>

          <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
            <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-4">
              My Session Status
            </h3>
            <div className="w-full h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={
                      mySessions.length > 0
                        ? sessionStatusData
                        : [{ name: "No sessions", value: 1 }]
                    }
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {(mySessions.length > 0
                      ? sessionStatusData
                      : [{ name: "No sessions", value: 1 }]
                    ).map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={
                          mySessions.length > 0
                            ? COLORS[idx % COLORS.length]
                            : "#E6DFD5"
                        }
                      />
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
                  <p className="text-[11px] font-semibold text-[#6B7A99]">
                    {s.name}
                  </p>
                  <p className="font-display text-sm font-extrabold text-[#0C173B]">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Enrolled Students Roster */}
      {activeTab === "students" && (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft overflow-hidden">
          <div className="p-6 border-b border-[#EFE9DF] flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#0C173B]">
                Students Enrolled in Your Sessions
              </h3>
              <p className="text-xs text-[#6B7A99] mt-0.5">
                Every student who booked one of your study sessions appears
                here.
              </p>
            </div>
          </div>
          {myBookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#EFE9DF]">
                <thead className="bg-cream/80">
                  <tr>
                    <th className="px-6 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                      Student
                    </th>
                    <th className="px-6 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                      Session
                    </th>
                    <th className="px-6 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                      Booked On
                    </th>
                    <th className="px-6 py-3.5 text-right text-[11px] font-extrabold uppercase tracking-wider text-[#7D89A3]">
                      Fee
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE3] bg-white">
                  {myBookings.map((b) => (
                    <tr key={b._id} className="hover:bg-cream/40">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <UserAvatar
                            name={b.name}
                            email={b.email}
                            sizeClass="w-9 h-9"
                            textClass="text-xs"
                          />
                          <div>
                            <p className="font-display text-sm font-bold text-[#0C173B]">
                              {b.name || "Student"}
                            </p>
                            <p className="text-xs text-[#6B7A99]">{b.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-[#0C173B]">
                        {b.sessionTitle}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#6B7A99]">
                        {b.bookedAt
                          ? new Date(b.bookedAt).toLocaleDateString()
                          : "Recent"}
                      </td>
                      <td className="px-6 py-4 text-right font-display text-sm font-extrabold text-royal-600">
                        {Number(b.registrationFee) > 0
                          ? `$${b.registrationFee}`
                          : "Free"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-14 px-6 text-center">
              <Users className="w-10 h-10 text-[#9AA6BF] mx-auto mb-3" />
              <h4 className="font-display text-lg font-extrabold text-[#0C173B]">
                No students enrolled yet
              </h4>
              <p className="text-sm text-[#5E6D8C] mt-1">
                Once students book your approved sessions, their details will
                show up right here.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Personal Admin Feedback */}
      {activeTab === "feedback" && (
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
          <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-5">
            Admin Review Feedback
          </h3>
          {myRejects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {myRejects.map((item) => (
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
                        {item.session?.sessionTitle || "Study Session"}
                      </h4>
                      <p className="text-xs text-[#6B7A99]">Needs revision</p>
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

      {/* Rejection Feedback Modal */}
      {selectedRejection && (
        <div className="fixed inset-0 bg-[#0C173B]/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-2xl p-6 sm:p-7 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-[#0C173B]">
                Admin Feedback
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
                <p className="text-xs font-bold uppercase text-[#7D89A3]">
                  Reason
                </p>
                <p className="mt-1 p-3 rounded-xl bg-red-50 text-red-700 font-semibold">
                  {selectedRejection.rejectionReason}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#7D89A3]">
                  Notes
                </p>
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
