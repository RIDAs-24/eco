"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { FEATURES, formatUSD } from "@/lib/pricing";
import type { FeatureKey } from "@/lib/types";

interface FeaturesStepProps {
  selected: FeatureKey[];
  onToggle: (feature: FeatureKey) => void;
}

export function FeaturesStep({ selected, onToggle }: FeaturesStepProps) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Select project features</h2>
        <p className="text-sm text-white/50">
          Choose the features your project requires. Each adds to the base price.
        </p>
      </div>

      {selected.length > 0 && (
        <div className="mb-4 px-4 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 font-medium">
          {selected.length} feature{selected.length !== 1 ? "s" : ""} selected
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {FEATURES.map((feature, i) => {
          const isSelected = selected.includes(feature.key);
          return (
            <motion.button
              key={feature.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onToggle(feature.key)}
              id={`feature-${feature.key}`}
              className={cn(
                "relative text-left rounded-xl border p-4 transition-all duration-200",
                isSelected
                  ? "border-indigo-500/50 bg-indigo-500/8 shadow-sm shadow-indigo-500/10"
                  : "border-white/5 bg-white/2 hover:border-white/12 hover:bg-white/4"
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all",
                    isSelected
                      ? "border-indigo-500 bg-indigo-500"
                      : "border-white/20 bg-transparent"
                  )}
                >
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-base">{feature.icon}</span>
                    <span className="text-sm font-semibold text-white">{feature.label}</span>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed mb-2">
                    {feature.description}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-indigo-400">
                      +{formatUSD(feature.price)}
                    </span>
                    <span className="text-xs text-white/30">
                      +{feature.deliveryDays}d delivery
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
