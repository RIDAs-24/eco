import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  id?: string;
}

export function GlassCard({ children, className, hover = false, glow = false, id }: GlassCardProps) {
  return (
    <div
      id={id}
      className={cn(
        "rounded-2xl glass-card relative overflow-hidden",
        hover && "hover-lift cursor-pointer",
        glow && "glow-sm",
        className
      )}
    >
      {/* Subtle inner highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
      {children}
    </div>
  );
}
