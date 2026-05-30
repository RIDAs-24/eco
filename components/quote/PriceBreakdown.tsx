"use client";

import { motion } from "framer-motion";
import { Clock, TrendingUp, Layers } from "lucide-react";
import { formatUSD, formatDelivery, getProjectTypeLabel } from "@/lib/pricing";
import type { PriceBreakdown, QuoteData } from "@/lib/types";

interface PriceBreakdownProps {
  pricing: PriceBreakdown;
  quote: QuoteData;
  compact?: boolean;
}

export function PriceBreakdownCard({ pricing, quote, compact = false }: PriceBreakdownProps) {
  const timelineSurcharge = pricing.total - pricing.subtotal;

  return (
    <div className="space-y-4">
      {/* Project type badge */}
      {quote.projectType && (
        <div className="flex items-center gap-2 text-xs">
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-white/50">
            {getProjectTypeLabel(quote.projectType)}
          </span>
        </div>
      )}

      {/* Live price */}
      <div>
        <div className="text-xs text-white/40 mb-1">Estimated Total</div>
        <motion.div
          key={pricing.total}
          initial={{ scale: 0.95, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-3xl font-black text-white"
        >
          {pricing.total > 0 ? formatUSD(pricing.total) : "—"}
        </motion.div>
      </div>

      {/* Delivery */}
      {pricing.deliveryDays > 0 && (
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-sm text-emerald-400 font-semibold">
            {formatDelivery(pricing.deliveryDays)} delivery
          </span>
        </div>
      )}

      {/* Breakdown */}
      {!compact && pricing.total > 0 && (
        <div className="space-y-2 pt-2 border-t border-white/5">
          <div className="flex justify-between text-xs">
            <span className="text-white/40">Base price</span>
            <span className="text-white font-medium">{formatUSD(pricing.basePrice)}</span>
          </div>

          {pricing.featureBreakdown.map((f) => (
            <div key={f.label} className="flex justify-between text-xs">
              <span className="text-white/40">+ {f.label}</span>
              <span className="text-white/70">{formatUSD(f.price)}</span>
            </div>
          ))}

          {timelineSurcharge !== 0 && (
            <div className="flex justify-between text-xs">
              <span className="text-white/40">
                {timelineSurcharge > 0 ? "Rush surcharge" : "Flexible discount"}
              </span>
              <span
                className={timelineSurcharge > 0 ? "text-amber-400" : "text-emerald-400"}
              >
                {timelineSurcharge > 0 ? "+" : ""}
                {formatUSD(timelineSurcharge)}
              </span>
            </div>
          )}

          <div className="flex justify-between text-sm pt-2 border-t border-white/5 font-bold">
            <span className="text-white">Total</span>
            <span className="gradient-text">{formatUSD(pricing.total)}</span>
          </div>
        </div>
      )}

      {/* Features list compact */}
      {!compact && quote.selectedFeatures.length > 0 && (
        <div className="pt-2">
          <div className="text-xs text-white/30 mb-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Added features
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quote.selectedFeatures.map((f) => (
              <span
                key={f}
                className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
