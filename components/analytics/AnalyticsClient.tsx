"use client";

import { motion } from "framer-motion";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { useLeads } from "@/hooks/useLeads";
import { computeAnalytics } from "@/lib/analytics";
import { formatUSD } from "@/lib/pricing";
import { TableSkeleton } from "@/components/ui/LoadingSkeleton";
import { TrendingUp, DollarSign, Trophy, Target, Users, Percent } from "lucide-react";

const CHART_COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl p-3 border border-indigo-500/20 shadow-xl">
      <p className="text-xs text-white/50 mb-1">{label}</p>
      {payload.map((p: { name: string; value: number; color: string }, i: number) => (
        <p key={i} className="text-sm font-bold" style={{ color: p.color }}>
          {p.name === "revenue" || p.name === "Revenue"
            ? formatUSD(p.value)
            : p.value}
        </p>
      ))}
    </div>
  );
};

export function AnalyticsClient() {
  const { leads, loading } = useLeads();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050510] pt-24 pb-16 px-4">
        <TableSkeleton rows={6} />
      </div>
    );
  }

  const analytics = computeAnalytics(leads);

  const kpiCards = [
    {
      label: "Total Leads",
      value: analytics.totalLeads.toString(),
      icon: Users,
      sub: `${analytics.newLeads} new this period`,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
    },
    {
      label: "Won Projects",
      value: analytics.won.toString(),
      icon: Trophy,
      sub: `${analytics.lost} lost`,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      label: "Conversion Rate",
      value: `${analytics.conversionRate}%`,
      icon: Percent,
      sub: "Won / (Won + Lost)",
      color: "text-violet-400",
      bg: "bg-violet-500/10",
      border: "border-violet-500/20",
    },
    {
      label: "Total Revenue",
      value: formatUSD(analytics.totalRevenue),
      icon: DollarSign,
      sub: `avg ${formatUSD(analytics.averageDealSize)} / deal`,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      label: "Pipeline Value",
      value: formatUSD(analytics.projectedRevenue),
      icon: TrendingUp,
      sub: "50% close rate on actives",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
    },
    {
      label: "Active Deals",
      value: (analytics.contacted + analytics.negotiating).toString(),
      icon: Target,
      sub: `${analytics.negotiating} negotiating`,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      border: "border-pink-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050510] pt-24 pb-16">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-1">Analytics</h1>
          <p className="text-white/40 text-sm">
            Revenue insights, conversion tracking, and pipeline overview
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {kpiCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <GlassCard className="p-4" id={`kpi-${card.label.toLowerCase().replace(/\s/g, "-")}`}>
                <div className={`w-8 h-8 rounded-xl ${card.bg} border ${card.border} flex items-center justify-center mb-3`}>
                  <card.icon className={`w-4 h-4 ${card.color}`} />
                </div>
                <div className={`text-xl font-black ${card.color} mb-0.5`}>{card.value}</div>
                <div className="text-[10px] text-white/40 leading-tight">{card.label}</div>
                <div className="text-[10px] text-white/25 mt-1 leading-tight">{card.sub}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Revenue over time */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6" id="revenue-chart">
              <h3 className="text-sm font-bold text-white mb-1">Revenue Over Time</h3>
              <p className="text-xs text-white/40 mb-5">Monthly won revenue (USD)</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.revenueByMonth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      dot={{ fill: "#6366f1", r: 4 }}
                      activeDot={{ r: 6, fill: "#8b5cf6" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project type distribution */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard className="p-6" id="project-type-chart">
              <h3 className="text-sm font-bold text-white mb-1">Project Types</h3>
              <p className="text-xs text-white/40 mb-5">Distribution of leads</p>
              {analytics.projectTypeDistribution.length > 0 ? (
                <div className="h-56 flex flex-col">
                  <ResponsiveContainer width="100%" height="65%">
                    <PieChart>
                      <Pie
                        data={analytics.projectTypeDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={60}
                        dataKey="value"
                        paddingAngle={3}
                      >
                        {analytics.projectTypeDistribution.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-1.5 overflow-auto mt-2">
                    {analytics.projectTypeDistribution.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ background: item.color }}
                          />
                          <span className="text-white/50">{item.name}</span>
                        </div>
                        <span className="font-semibold text-white">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-56 flex items-center justify-center text-white/20 text-sm">
                  No data yet
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Leads per month */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassCard className="p-6" id="leads-chart">
              <h3 className="text-sm font-bold text-white mb-1">Leads per Month</h3>
              <p className="text-xs text-white/40 mb-5">Total new leads by month</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.revenueByMonth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="leads"
                      fill="#6366f1"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Conversion funnel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlassCard className="p-6" id="funnel-chart">
              <h3 className="text-sm font-bold text-white mb-1">Pipeline Funnel</h3>
              <p className="text-xs text-white/40 mb-5">Lead progression stages</p>
              <div className="space-y-3">
                {analytics.funnelData.map((stage, i) => (
                  <div key={stage.stage}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/60">{stage.stage}</span>
                      <span className="font-semibold text-white">
                        {stage.count} ({stage.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stage.percentage}%` }}
                        transition={{ delay: 0.7 + i * 0.1, duration: 0.6 }}
                        className="h-full rounded-full"
                        style={{
                          background: CHART_COLORS[i] ?? "#6366f1",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {leads.length === 0 && (
                <p className="text-center text-white/20 text-sm mt-8">
                  Submit a quote to see funnel data
                </p>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
