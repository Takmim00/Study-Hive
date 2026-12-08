"use client";

import { useQuery } from "@tanstack/react-query";
import { BookOpen, FolderOpen, ShieldCheck, Users } from "lucide-react";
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
import RiveOwlMascot from "../../components/RiveOwlMascot";
import useAuth from "../../hook/useAuth";
import useAxiosSecure from "../../hook/useAxiosSecure";

const COLORS = ["#3B7BF8", "#F79806", "#0C173B"];

const monthlyData = [
  { name: "Jan", users: 65, sessions: 42, materials: 28 },
  { name: "Feb", users: 78, sessions: 50, materials: 32 },
  { name: "Mar", users: 90, sessions: 58, materials: 37 },
  { name: "Apr", users: 81, sessions: 56, materials: 42 },
  { name: "May", users: 95, sessions: 64, materials: 45 },
  { name: "Jun", users: 110, sessions: 70, materials: 52 },
];

const userTypeData = [
  { name: "Students", value: 65 },
  { name: "Tutors", value: 25 },
  { name: "Admins", value: 10 },
];

const AdminDashboard = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: stats = {} } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin-stats");
      return res.data || {};
    },
  });

  const statsArray = [
    { category: "Users", label: "Total Users", quantity: stats.user || 0, icon: Users },
    { category: "Booked", label: "Booked Sessions", quantity: stats.booked || 0, icon: BookOpen },
    { category: "Materials", label: "Study Materials", quantity: stats.metarials || 0, icon: FolderOpen },
  ];

  return (
    <div className="space-y-8">
      {/* Admin Welcome Banner */}
      <div className="relative rounded-[28px] bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370] text-white p-7 sm:p-9 overflow-hidden shadow-card">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FFE082] text-xs font-bold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Control Center
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Welcome back,{" "}
              <span className="text-[#FFC93C]">
                {user?.displayName || "Admin"}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#DCE9FF] mt-2 max-w-xl">
              Monitor platform growth, approve study sessions, and keep the
              StudyHive community thriving.
            </p>
          </div>
          <div className="hidden sm:block shrink-0">
            <RiveOwlMascot
              variant="hero"
              className="w-24 h-auto drop-shadow-[0_12px_18px_rgba(2,14,54,0.45)]"
            />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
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
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${color}18`, color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-4 h-1.5 w-full rounded-full bg-cream overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${70 + idx * 8}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Growth Area Chart */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0C173B] mb-5">
          Platform Growth Overview
        </h2>
        <div className="w-full h-[310px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="admUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B7BF8" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#3B7BF8" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="admSessions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F79806" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#F79806" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#EAE2D8" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#6B7A99", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6B7A99", fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="users" stroke="#3B7BF8" strokeWidth={2.5} fill="url(#admUsers)" />
              <Area type="monotone" dataKey="sessions" stroke="#F79806" strokeWidth={2.5} fill="url(#admSessions)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
          <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-4">
            Live Platform Totals
          </h3>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statsArray} barSize={48}>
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

        <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-7">
          <h3 className="font-display text-lg font-extrabold text-[#0C173B] mb-4">
            Community Breakdown
          </h3>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {userTypeData.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
