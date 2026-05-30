"use client";

import { motion } from "framer-motion";
import { Clock, Zap, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { TIMELINE_OPTIONS, formatUSD } from "@/lib/pricing";
import type { Timeline } from "@/lib/types";

interface BudgetStepProps {
  timeline: Timeline;
  budgetRange: [number, number];
  description: string;
  onTimeline: (t: Timeline) => void;
  onBudgetRange: (r: [number, number]) => void;
  onDescription: (d: string) => void;
}

const TIMELINE_ICONS = {
  rush: Zap,
  standard: Clock,
  relaxed: Leaf,
};

const TIMELINE_COLORS = {
  rush: "from-amber-500 to-orange-500",
  standard: "from-indigo-500 to-violet-600",
  relaxed: "from-emerald-500 to-cyan-500",
};

const BUDGET_PRESETS: [number, number][] = [
  [1000, 5000],
  [5000, 15000],
  [15000, 30000],
  [30000, 60000],
];

export function BudgetStep({
  timeline,
  budgetRange,
  description,
  onTimeline,
  onBudgetRange,
  onDescription,
}: BudgetStepProps) {
  return (
    <div className="space-y-8">
      {/* Timeline */}
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Timeline & Budget</h2>
        <p className="text-sm text-white/50 mb-5">
          Set your preferred delivery timeline and client budget range
        </p>

        <label className="block text-xs font-semibold text-white/50 mb-3">
          Delivery Timeline
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TIMELINE_OPTIONS.map((option, i) => {
            const Icon = TIMELINE_ICONS[option.key];
            const isSelected = timeline === option.key;
            return (
              <motion.button
                key={option.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => onTimeline(option.key)}
                id={`timeline-${option.key}`}
                className={cn(
                  "text-left rounded-xl border p-4 transition-all duration-200",
                  isSelected
                    ? "border-indigo-500/50 bg-indigo-500/8"
                    : "border-white/5 bg-white/2 hover:border-white/12"
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center",
                      TIMELINE_COLORS[option.key]
                    )}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-bold text-white">{option.label}</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed mb-2">
                  {option.description}
                </p>
                <div className="text-xs font-semibold text-indigo-400">
                  {option.multiplier > 1
                    ? `+${Math.round((option.multiplier - 1) * 100)}% cost`
                    : option.multiplier < 1
                    ? `${Math.round((option.multiplier - 1) * 100)}% cost`
                    : "Standard pricing"}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Budget range */}
      <div>
        <label className="block text-xs font-semibold text-white/50 mb-3">
          Client Budget Range
        </label>
        <div className="grid grid-cols-2 gap-3">
          {BUDGET_PRESETS.map(([min, max]) => {
            const isSelected = budgetRange[0] === min && budgetRange[1] === max;
            return (
              <button
                key={`${min}-${max}`}
                id={`budget-${min}-${max}`}
                onClick={() => onBudgetRange([min, max])}
                className={cn(
                  "rounded-xl border px-4 py-3 text-sm font-medium transition-all",
                  isSelected
                    ? "border-indigo-500/50 bg-indigo-500/10 text-white"
                    : "border-white/5 bg-white/2 text-white/50 hover:border-white/12 hover:text-white"
                )}
              >
                {formatUSD(min)} — {formatUSD(max)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="project-description"
          className="block text-xs font-semibold text-white/50 mb-3"
        >
          Project Description{" "}
          <span className="text-white/25 font-normal">(optional)</span>
        </label>
        <textarea
          id="project-description"
          value={description}
          onChange={(e) => onDescription(e.target.value)}
          placeholder="Briefly describe the project goals, target audience, or any specific requirements..."
          rows={4}
          className="w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder-white/25 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/30 transition-all"
        />
        <p className="text-xs text-white/25 mt-1.5">
          This will appear on the generated PDF quotation
        </p>
      </div>
    </div>
  );
}
