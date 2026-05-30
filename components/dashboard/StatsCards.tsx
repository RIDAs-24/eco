"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, DollarSign, Trophy, Target, Clock } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatUSD } from "@/lib/pricing";
import type { Lead } from "@/lib/types";
import { computeAnalytics } from "@/lib/analytics";

interface StatsCardsProps {
  leads: Lead[];
}

export function StatsCards({ leads }: StatsCardsProps) {
  const analytics = computeAnalytics(leads);

  const stats = [
    {
      label: "Total Leads",
      value: analytics.totalLeads.toString(),
      icon: Users,
      color: "from-indigo-500 to-violet-600",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
      sub: `${analytics.newLeads} new`,
    },
    {
      label: "Won Projects",
      value: analytics.won.toString(),
      icon: Trophy,
      color: "from-emerald-500 to-cyan-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      sub: `${analytics.conversionRate}% conversion`,
    },
    {
      label: "Total Revenue",
      value: formatUSD(analytics.totalRevenue),
      icon: DollarSign,
      color: "from-amber-500 to-orange-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      sub: `avg ${formatUSD(analytics.averageDealSize)}/deal`,
    },
    {
      label: "Pipeline Value",
      value: formatUSD(analytics.projectedRevenue),
      icon: TrendingUp,
      color: "from-violet-500 to-purple-600",
      bg: "bg-violet-500/10",
      border: "border-violet-500/20",
      sub: `${analytics.negotiating} negotiating`,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <GlassCard className="p-5" id={`stat-card-${stat.label.toLowerCase().replace(/\s/g, "-")}`}>
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-10 h-10 rounded-xl ${stat.bg} border ${stat.border} flex items-center justify-center`}
              >
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${stat.bg} border ${stat.border} text-white/50`}
              >
                USD
              </div>
            </div>
            <div className="text-2xl font-black text-white mb-0.5">{stat.value}</div>
            <div className="text-xs text-white/40">{stat.label}</div>
            <div className="text-xs text-white/25 mt-1">{stat.sub}</div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
