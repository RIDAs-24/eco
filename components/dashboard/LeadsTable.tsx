"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download, FileText, Trash2, ChevronDown, ChevronUp,
  Edit3, Check, X, Clock
} from "lucide-react";
import { StatusBadge, STATUS_CONFIG } from "./StatusBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatUSD, getProjectTypeLabel } from "@/lib/pricing";
import { formatRelativeTime, formatDate } from "@/lib/utils";
import { generateQuotePDF } from "@/lib/pdf";
import { triggerConfetti } from "@/components/ui/ConfettiEffect";
import type { Lead, LeadStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL_STATUSES: LeadStatus[] = ["new", "contacted", "negotiating", "won", "lost"];

interface LeadsTableProps {
  leads: Lead[];
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDelete: (id: string) => void;
}

function LeadRow({
  lead,
  onUpdateStatus,
  onUpdateNotes,
  onDelete,
}: {
  lead: Lead;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDelete: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(lead.notes);
  const [statusOpen, setStatusOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleStatusChange = (status: LeadStatus) => {
    if (status === "won" && lead.status !== "won") {
      triggerConfetti();
    }
    onUpdateStatus(lead.id, status);
    setStatusOpen(false);
  };

  const handleSaveNotes = () => {
    onUpdateNotes(lead.id, notesValue);
    setEditingNotes(false);
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      await generateQuotePDF(lead);
    } finally {
      setDownloading(false);
    }
  };

  const initials = lead.client.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="rounded-xl border border-white/5 bg-white/2 overflow-hidden"
    >
      {/* Main row */}
      <div
        className="flex items-center gap-4 p-4 cursor-pointer hover:bg-white/2 transition-colors"
        onClick={() => setExpanded((e) => !e)}
      >
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-white">{initials}</span>
        </div>

        {/* Client info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white truncate">
              {lead.client.name}
            </span>
            {lead.client.company && (
              <span className="text-xs text-white/35 truncate hidden sm:block">
                · {lead.client.company}
              </span>
            )}
          </div>
          <div className="text-xs text-white/35 truncate">{lead.client.email}</div>
        </div>

        {/* Project type */}
        <div className="hidden md:block text-xs text-white/40 truncate max-w-[140px]">
          {lead.quote.projectType ? getProjectTypeLabel(lead.quote.projectType) : "—"}
        </div>

        {/* Price */}
        <div className="text-sm font-bold text-white hidden sm:block">
          {formatUSD(lead.pricing.total)}
        </div>

        {/* Status */}
        <div className="relative">
          <button
            id={`status-btn-${lead.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setStatusOpen((o) => !o);
            }}
            className="flex items-center gap-1"
          >
            <StatusBadge status={lead.status} />
            <ChevronDown className="w-3 h-3 text-white/30" />
          </button>

          <AnimatePresence>
            {statusOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-1 z-50 w-40 rounded-xl border border-white/10 bg-[#0f0f1e] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {ALL_STATUSES.map((s) => {
                  const cfg = STATUS_CONFIG[s];
                  return (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(s)}
                      className={cn(
                        "w-full text-left flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-colors",
                        lead.status === s
                          ? "bg-indigo-500/10 text-white"
                          : "text-white/50 hover:text-white hover:bg-white/4"
                      )}
                    >
                      <span className={cn("w-2 h-2 rounded-full", cfg.dot)} />
                      {cfg.label}
                      {lead.status === s && <Check className="w-3 h-3 ml-auto text-indigo-400" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Date */}
        <div className="hidden lg:flex items-center gap-1 text-xs text-white/30">
          <Clock className="w-3 h-3" />
          {formatRelativeTime(lead.createdAt)}
        </div>

        {/* Expand */}
        <div className="text-white/30">
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/5"
          >
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Price breakdown */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-white/40 mb-3">Quote Details</div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Base price</span>
                  <span className="text-white">{formatUSD(lead.pricing.basePrice)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Features</span>
                  <span className="text-white">{formatUSD(lead.pricing.featuresTotal)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Timeline</span>
                  <span className="text-white capitalize">{lead.quote.timeline}</span>
                </div>
                <div className="flex justify-between text-xs font-bold pt-1 border-t border-white/5">
                  <span className="text-white">Total</span>
                  <span className="text-indigo-400">{formatUSD(lead.pricing.total)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Delivery</span>
                  <span className="text-emerald-400">{lead.pricing.deliveryDays} days</span>
                </div>
                <div className="text-xs text-white/30 mt-1">
                  Created {formatDate(lead.createdAt)}
                </div>
              </div>

              {/* Notes */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs font-semibold text-white/40">Notes</div>
                  {!editingNotes && (
                    <button
                      onClick={() => setEditingNotes(true)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                  )}
                </div>
                {editingNotes ? (
                  <div className="space-y-2">
                    <textarea
                      value={notesValue}
                      onChange={(e) => setNotesValue(e.target.value)}
                      rows={3}
                      id={`notes-${lead.id}`}
                      className="w-full rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-white placeholder-white/25 resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                      placeholder="Add notes about this client..."
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveNotes}
                        className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30"
                      >
                        <Check className="w-3 h-3" />
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setNotesValue(lead.notes);
                          setEditingNotes(false);
                        }}
                        className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-white/5 text-white/40 hover:bg-white/10"
                      >
                        <X className="w-3 h-3" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-white/40 leading-relaxed">
                    {lead.notes || "No notes yet. Click Edit to add some."}
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="px-5 pb-5 flex items-center gap-3">
              <button
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-all disabled:opacity-50"
                id={`download-pdf-${lead.id}`}
              >
                <Download className="w-3.5 h-3.5" />
                {downloading ? "Generating..." : "Download PDF"}
              </button>
              <button
                onClick={() => onDelete(lead.id)}
                className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/15 transition-all"
                id={`delete-lead-${lead.id}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function LeadsTable({
  leads,
  onUpdateStatus,
  onUpdateNotes,
  onDelete,
}: LeadsTableProps) {
  if (leads.length === 0) {
    return (
      <div className="text-center py-16">
        <FileText className="w-12 h-12 text-white/10 mx-auto mb-4" />
        <h3 className="text-base font-semibold text-white/40 mb-2">No leads found</h3>
        <p className="text-sm text-white/25">
          Try adjusting your search or filters, or generate a new quote.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="hidden md:grid grid-cols-[auto_1fr_140px_100px_140px_120px_auto] gap-4 px-4 py-2 text-[10px] font-semibold text-white/30 uppercase tracking-widest">
        <div className="w-9" />
        <div>Client</div>
        <div>Project</div>
        <div>Value</div>
        <div>Status</div>
        <div>Created</div>
        <div className="w-4" />
      </div>

      <AnimatePresence mode="popLayout">
        {leads.map((lead) => (
          <LeadRow
            key={lead.id}
            lead={lead}
            onUpdateStatus={onUpdateStatus}
            onUpdateNotes={onUpdateNotes}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
