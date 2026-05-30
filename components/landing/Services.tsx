"use client";

import { motion } from "framer-motion";
import {
  FileText, BarChart3, Users, Download, Zap, Globe,
  CheckSquare, Clock, Shield, Sparkles
} from "lucide-react";

const SERVICES = [
  {
    icon: Zap,
    label: "Instant Quote Generation",
    description: "Answer a few questions and get a detailed, professional price estimate in under 3 minutes.",
    color: "from-indigo-500 to-violet-600",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    icon: FileText,
    label: "PDF Proposal Export",
    description: "Generate beautifully branded PDF quotations with your client's details and full price breakdown.",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Users,
    label: "Client Lead Management",
    description: "Track every lead from first contact to closed deal with status management and notes.",
    color: "from-cyan-500 to-indigo-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: BarChart3,
    label: "Revenue Analytics",
    description: "Visualize your pipeline, track conversion rates, and forecast revenue with interactive charts.",
    color: "from-emerald-500 to-cyan-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: CheckSquare,
    label: "Smart Feature Pricing",
    description: "Select from 10+ project features and watch the price update live with our intelligent pricing engine.",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Download,
    label: "CSV Export",
    description: "Export all your leads and quote history to CSV for use in Excel, CRM tools, or accounting software.",
    color: "from-pink-500 to-rose-500",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
];

const HOW_IT_WORKS = [
  { step: "01", label: "Select Project Type", desc: "Choose from 6 project categories" },
  { step: "02", label: "Pick Features", desc: "Add authentication, payments, AI, and more" },
  { step: "03", label: "Set Timeline", desc: "Rush, standard, or flexible delivery" },
  { step: "04", label: "Download Quote", desc: "Get a branded PDF in seconds" },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-[#050510]">
      <div className="absolute inset-0 bg-dot opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-4"
          >
            <Sparkles className="w-3 h-3" />
            EVERYTHING YOU NEED
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4"
          >
            Built for freelancers who{" "}
            <span className="gradient-text">close deals</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Stop spending hours writing proposals. ScopeIQ handles everything from
            scoping to PDF delivery in minutes.
          </motion.p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`glass-card rounded-2xl p-6 border ${service.border} hover-lift`}
            >
              <div className={`w-10 h-10 rounded-xl ${service.bg} border ${service.border} flex items-center justify-center mb-4`}>
                <service.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{service.label}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-black text-white mb-3"
          >
            How it works
          </motion.h2>
          <p className="text-white/40">From idea to signed proposal in 4 steps</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative glass-card rounded-2xl p-6 text-center"
            >
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-indigo-500/50 to-transparent z-10" />
              )}
              <div className="text-4xl font-black gradient-text mb-3 opacity-40">
                {step.step}
              </div>
              <h3 className="text-sm font-bold text-white mb-2">{step.label}</h3>
              <p className="text-xs text-white/40">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
