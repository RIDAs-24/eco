"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Star, Play, CheckCircle2 } from "lucide-react";
import { GradientButton } from "@/components/ui/GradientButton";

const STATS = [
  { value: "2,400+", label: "Quotes Generated" },
  { value: "$12M+", label: "Revenue Scoped" },
  { value: "96%", label: "Client Satisfaction" },
  { value: "3 min", label: "Avg. Quote Time" },
];

const BADGES = ["Free to start", "No credit card", "PDF export", "Lead tracking"];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Layered background */}
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-[120px] animate-pulse [animation-delay:1s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[160px]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8"
        >
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>Smart Project Scoping & Instant Quotes</span>
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6"
        >
          Generate Client Quotes
          <br />
          <span className="gradient-text">in Under 3 Minutes</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          ScopeIQ helps freelancers and web agencies scope projects instantly, generate
          branded PDF proposals, and manage client leads — all in one place.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <Link href="/quote">
            <GradientButton size="lg" icon={<Zap className="w-4 h-4" />} id="hero-cta-primary">
              Generate Free Quote
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </Link>
          <Link href="/dashboard">
            <GradientButton variant="outline" size="lg" id="hero-cta-secondary">
              View Dashboard
            </GradientButton>
          </Link>
        </motion.div>

        {/* Feature badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
        >
          {BADGES.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 text-xs text-white/40 font-medium"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              {badge}
            </span>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-card rounded-2xl p-5 text-center"
            >
              <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* App preview mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 relative max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-1 border border-indigo-500/20 shadow-2xl shadow-indigo-500/10">
            <div className="rounded-2xl bg-[#0a0a18] p-6 sm:p-8">
              {/* Fake window chrome */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                <div className="ml-4 flex-1 h-6 rounded-md bg-white/5 flex items-center px-3">
                  <span className="text-xs text-white/30">scopeiq.dev/quote</span>
                </div>
              </div>

              {/* Fake quote wizard preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Portfolio Website", price: "$800", icon: "🎨", active: false },
                  { label: "SaaS Application", price: "$8,000", icon: "🚀", active: true },
                  { label: "E-commerce Store", price: "$4,500", icon: "🛒", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-xl p-4 border transition-all ${
                      item.active
                        ? "border-indigo-500/50 bg-indigo-500/10"
                        : "border-white/5 bg-white/3"
                    }`}
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="text-sm font-semibold text-white mb-1">{item.label}</div>
                    <div className="text-xs text-indigo-400 font-bold">from {item.price}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-violet-500/10 border border-indigo-500/20">
                <div>
                  <div className="text-xs text-white/40 mb-1">Live Estimate</div>
                  <div className="text-2xl font-black text-white">$11,500</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-white/40 mb-1">Delivery</div>
                  <div className="text-lg font-bold text-emerald-400">~10 weeks</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-5 -right-4 sm:-right-8 glass-card rounded-2xl px-4 py-3 border border-emerald-500/30 shadow-xl hidden sm:block"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-white font-semibold">PDF Generated!</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-4 sm:-left-8 glass-card rounded-2xl px-4 py-3 border border-indigo-500/30 shadow-xl hidden sm:block"
          >
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-xs text-white font-semibold">5 new leads today</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
