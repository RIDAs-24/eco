"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PROJECT_TYPES } from "@/lib/pricing";
import type { ProjectType } from "@/lib/types";

interface ProjectTypeStepProps {
  selected: ProjectType | null;
  onSelect: (type: ProjectType) => void;
}

export function ProjectTypeStep({ selected, onSelect }: ProjectTypeStepProps) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">What are you building?</h2>
        <p className="text-sm text-white/50">Select the project type that best matches your client&apos;s needs</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PROJECT_TYPES.map((type, i) => {
          const isSelected = selected === type.key;
          return (
            <motion.button
              key={type.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => onSelect(type.key)}
              id={`project-type-${type.key}`}
              className={cn(
                "relative text-left rounded-2xl border p-5 transition-all duration-200 group",
                isSelected
                  ? "border-indigo-500/60 bg-indigo-500/10 shadow-lg shadow-indigo-500/10"
                  : "border-white/5 bg-white/2 hover:border-white/15 hover:bg-white/4"
              )}
            >
              {type.popular && (
                <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300">
                  POPULAR
                </span>
              )}
              {isSelected && (
                <motion.div
                  layoutId="project-type-highlight"
                  className="absolute inset-0 rounded-2xl border-2 border-indigo-500/50"
                  transition={{ type: "spring", bounce: 0.2 }}
                />
              )}

              <div className="text-2xl mb-3">{type.icon}</div>
              <div className="font-semibold text-white text-sm mb-1">{type.label}</div>
              <div className="text-xs text-white/40 mb-3 leading-relaxed">{type.description}</div>
              <div className="text-xs font-bold text-indigo-400">
                from ${type.basePrice.toLocaleString()}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
