"use client";

import { useQuery } from "@tanstack/react-query";
import { BookOpen, FolderOpen, Sparkles, Users } from "lucide-react";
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
import useAxiosSecure from "../../hook/useAxiosSecure";

const colors = ["#3B7BF8", "#F79806", "#0C173B"];

const StudentDashboard = () => {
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
    { category: "Community", label: "Active Users", quantity: stats.user || 0, icon: Users },
    { category: "Booked", label: "Booked Sessions", quantity: stats.booked || 0, icon: BookOpen },
    { category: "Materials", label: "Study Materials", quantity: stats.metarials || 0, icon: FolderOpen },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl bg-[#0C173B] text-white px-3.5 py-2 shadow-lg text-xs font-semibold">
          {`${label}: ${payload[0].value}`}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative rounded-[28px] bg-gradient-to-r from-[#0842B4] via-[#063192] to-[#042370] text-white p-7 sm:p-9 overflow-hidden shadow-card">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FFE082] text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Student Dashboard
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Welcome back,{" "}
              <span className="text-[#FFC93C]">
                {user?.displayName || "Learner"}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#DCE9FF] mt-2 max-w-xl">
              Track your booked study sessions, explore tutor materials, and
              keep your personal notes organized.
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
        {statsArray.map((stat, index) => {
          const Icon = stat.icon;
          const color = colors[index % colors.length];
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
                  style={{ width: "68%", backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Card */}
      <div className="rounded-[28px] bg-white border border-[#EAE2D8] shadow-soft p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="font-display text-xl font-extrabold text-[#0C173B]">
            Platform Activity Overview
          </h2>
          <p className="text-sm text-[#6B7A99] mt-0.5">
            Live breakdown of users, booked sessions, and shared materials.
          </p>
        </div>

        <div className="w-full h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={statsArray}
              margin={{ top: 16, right: 20, left: 0, bottom: 10 }}
              barSize={54}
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
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#7D89A3", fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#FBF7F4" }} />
              <Bar dataKey="quantity" radius={[14, 14, 4, 4]}>
                {statsArray.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                  />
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
