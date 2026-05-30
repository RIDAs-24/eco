"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ChevronRight, ChevronLeft, Check, FileText, Download,
  Sparkles, ArrowRight, LayoutGrid
} from "lucide-react";
import { useQuote } from "@/hooks/useQuote";
import { useLeads } from "@/hooks/useLeads";
import { ProjectTypeStep } from "./ProjectTypeStep";
import { FeaturesStep } from "./FeaturesStep";
import { BudgetStep } from "./BudgetStep";
import { ClientInfoStep } from "./ClientInfoStep";
import { PriceBreakdownCard } from "./PriceBreakdown";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { ConfettiEffect } from "@/components/ui/ConfettiEffect";
import { generateQuotePDF } from "@/lib/pdf";
import { generateId } from "@/lib/utils";
import type { ClientInfo, Lead } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

const STEPS = [
  { id: "type", label: "Project Type", icon: LayoutGrid },
  { id: "features", label: "Features", icon: Sparkles },
  { id: "budget", label: "Timeline", icon: FileText },
  { id: "client", label: "Your Info", icon: FileText },
];

export function QuoteWizard() {
  const router = useRouter();
  const { quote, pricing, step, setProjectType, toggleFeature, setTimeline, setBudgetRange, setDescription, nextStep, prevStep } = useQuote();
  const { addLead } = useLeads();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [generatedLead, setGeneratedLead] = useState<Lead | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const CLIENT_FORM_ID = "client-info-form";

  const canProceed = () => {
    if (step === 0) return quote.projectType !== null;
    if (step === 1) return true; // features optional
    if (step === 2) return true;
    return true;
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) nextStep();
  };

  const handleClientSubmit = async (clientInfo: ClientInfo) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));

    const lead: Lead = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "new",
      client: clientInfo,
      quote,
      pricing,
      notes: "",
    };

    addLead(lead);
    setGeneratedLead(lead);
    setSubmitted(true);
    setConfetti(true);
    setSubmitting(false);
  };

  const handleDownloadPDF = async () => {
    if (!generatedLead) return;
    setDownloading(true);
    try {
      await generateQuotePDF(generatedLead);
    } finally {
      setDownloading(false);
    }
  };

  if (submitted && generatedLead) {
    return (
      <>
        <ConfettiEffect trigger={confetti} onComplete={() => setConfetti(false)} />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center px-4"
        >
          <GlassCard className="p-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-6"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-2xl font-black text-white mb-2">Quote Generated!</h2>
            <p className="text-white/50 text-sm mb-6">
              Your quote for{" "}
              <span className="text-white font-semibold">{generatedLead.client.name}</span>{" "}
              has been saved to your dashboard.
            </p>

            {/* Summary */}
            <div className="rounded-xl bg-indigo-500/8 border border-indigo-500/20 p-5 mb-8 text-left">
              <PriceBreakdownCard pricing={pricing} quote={quote} />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <GradientButton
                onClick={handleDownloadPDF}
                loading={downloading}
                icon={<Download className="w-4 h-4" />}
                size="lg"
                className="flex-1"
                id="download-pdf-btn"
              >
                Download PDF Quote
              </GradientButton>
              <Link href="/dashboard" className="flex-1">
                <GradientButton
                  variant="outline"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="w-full"
                  id="view-dashboard-btn"
                >
                  View in Dashboard
                </GradientButton>
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4">
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {STEPS.map((s, i) => {
          const isDone = i < step;
          const isActive = i === step;
          return (
            <div key={s.id} className="flex items-center gap-2">
              <div
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 text-xs font-semibold",
                  isDone
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                    : isActive
                    ? "border-indigo-500/50 bg-indigo-500/10 text-white"
                    : "border-white/5 text-white/25"
                )}
              >
                {isDone ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px]">
                    {i + 1}
                  </span>
                )}
                <span className="hidden sm:block">{s.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("w-6 h-px", isDone ? "bg-emerald-500/40" : "bg-white/5")} />
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                {step === 0 && (
                  <ProjectTypeStep selected={quote.projectType} onSelect={setProjectType} />
                )}
                {step === 1 && (
                  <FeaturesStep selected={quote.selectedFeatures} onToggle={toggleFeature} />
                )}
                {step === 2 && (
                  <BudgetStep
                    timeline={quote.timeline}
                    budgetRange={quote.budgetRange}
                    description={quote.description}
                    onTimeline={setTimeline}
                    onBudgetRange={setBudgetRange}
                    onDescription={setDescription}
                  />
                )}
                {step === 3 && (
                  <ClientInfoStep onSubmit={handleClientSubmit} formId={CLIENT_FORM_ID} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Nav buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              <GradientButton
                variant="ghost"
                onClick={prevStep}
                disabled={step === 0}
                icon={<ChevronLeft className="w-4 h-4" />}
                id="wizard-prev"
              >
                Back
              </GradientButton>

              {step < STEPS.length - 1 ? (
                <GradientButton
                  onClick={handleNext}
                  disabled={!canProceed()}
                  id="wizard-next"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </GradientButton>
              ) : (
                <GradientButton
                  type="submit"
                  form={CLIENT_FORM_ID}
                  loading={submitting}
                  disabled={pricing.total === 0}
                  id="wizard-submit"
                >
                  Generate Quote
                  <Sparkles className="w-4 h-4" />
                </GradientButton>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Sidebar: live price */}
        <div className="lg:col-span-1">
          <GlassCard className="p-6 sticky top-24">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5">
              Live Estimate
            </h3>
            <PriceBreakdownCard pricing={pricing} quote={quote} />
            {pricing.total === 0 && (
              <p className="text-xs text-white/25 mt-4">
                Select a project type to see your estimate
              </p>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
