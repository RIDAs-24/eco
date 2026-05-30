"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Search, Filter, Download, Plus, RefreshCw, X
} from "lucide-react";
import { useLeads } from "@/hooks/useLeads";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { LeadsTable } from "@/components/dashboard/LeadsTable";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { TableSkeleton } from "@/components/ui/LoadingSkeleton";
import { exportLeadsCSV } from "@/lib/csv";
import { STATUS_CONFIG } from "@/components/dashboard/StatusBadge";
import type { LeadStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL_STATUSES: LeadStatus[] = ["new", "contacted", "negotiating", "won", "lost"];

export function DashboardClient() {
  const { leads, loading, updateStatus, updateNotes, removeLead } = useLeads();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");

  const filtered = useMemo(() => {
    let result = leads;
    if (statusFilter !== "all") {
      result = result.filter((l) => l.status === statusFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.client.name.toLowerCase().includes(q) ||
          l.client.email.toLowerCase().includes(q) ||
          (l.client.company && l.client.company.toLowerCase().includes(q))
      );
    }
    return result;
  }, [leads, search, statusFilter]);

  return (
    <div className="min-h-screen bg-[#050510] pt-24 pb-16">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Client Dashboard
            </h1>
            <p className="text-white/40 text-sm mt-1">
              Manage leads, track deals, update status
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => exportLeadsCSV(leads)}
              id="export-csv-btn"
              className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-white/10 bg-white/3 text-white/50 hover:text-white hover:bg-white/8 transition-all"
            >
              <Download className="w-4 h-4" />
              CSV
            </button>
            <Link href="/quote">
              <GradientButton icon={<Plus className="w-4 h-4" />} id="new-quote-btn">
                New Quote
              </GradientButton>
            </Link>
          </div>
        </div>

        {/* Stats */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <StatsCards leads={leads} />
          </motion.div>
        )}

        {/* Filters */}
        <GlassCard className="p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                id="leads-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, or company..."
                className="w-full rounded-xl border border-white/10 bg-white/3 pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/30 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Status filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setStatusFilter("all")}
                id="filter-all"
                className={cn(
                  "px-3 py-2 rounded-lg border text-xs font-semibold transition-all",
                  statusFilter === "all"
                    ? "border-indigo-500/50 bg-indigo-500/10 text-white"
                    : "border-white/5 text-white/35 hover:text-white hover:border-white/15"
                )}
              >
                All ({leads.length})
              </button>
              {ALL_STATUSES.map((s) => {
                const cfg = STATUS_CONFIG[s];
                const count = leads.filter((l) => l.status === s).length;
                return (
                  <button
                    key={s}
                    id={`filter-${s}`}
                    onClick={() => setStatusFilter(s)}
                    className={cn(
                      "px-3 py-2 rounded-lg border text-xs font-semibold transition-all",
                      statusFilter === s
                        ? `${cfg.bg} ${cfg.border} ${cfg.text}`
                        : "border-white/5 text-white/35 hover:text-white hover:border-white/15"
                    )}
                  >
                    {cfg.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </GlassCard>

        {/* Leads */}
        {loading ? (
          <TableSkeleton rows={5} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white/30">
                {filtered.length} lead{filtered.length !== 1 ? "s" : ""} shown
              </span>
            </div>
            <LeadsTable
              leads={filtered}
              onUpdateStatus={updateStatus}
              onUpdateNotes={updateNotes}
              onDelete={removeLead}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
