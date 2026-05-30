"use client";

import { useState, useCallback } from "react";
import type { QuoteData, FeatureKey, ProjectType, Timeline } from "@/lib/types";
import { calculatePrice } from "@/lib/pricing";

const DEFAULT_QUOTE: QuoteData = {
  projectType: null,
  selectedFeatures: [],
  timeline: "standard",
  budgetRange: [2000, 10000],
  description: "",
};

export function useQuote() {
  const [quote, setQuote] = useState<QuoteData>(DEFAULT_QUOTE);
  const [step, setStep] = useState(0);

  const pricing = calculatePrice(quote);

  const setProjectType = useCallback((type: ProjectType) => {
    setQuote((prev) => ({ ...prev, projectType: type }));
  }, []);

  const toggleFeature = useCallback((feature: FeatureKey) => {
    setQuote((prev) => {
      const has = prev.selectedFeatures.includes(feature);
      return {
        ...prev,
        selectedFeatures: has
          ? prev.selectedFeatures.filter((f) => f !== feature)
          : [...prev.selectedFeatures, feature],
      };
    });
  }, []);

  const setTimeline = useCallback((timeline: Timeline) => {
    setQuote((prev) => ({ ...prev, timeline }));
  }, []);

  const setBudgetRange = useCallback((range: [number, number]) => {
    setQuote((prev) => ({ ...prev, budgetRange: range }));
  }, []);

  const setDescription = useCallback((description: string) => {
    setQuote((prev) => ({ ...prev, description }));
  }, []);

  const reset = useCallback(() => {
    setQuote(DEFAULT_QUOTE);
    setStep(0);
  }, []);

  const nextStep = useCallback(() => setStep((s) => s + 1), []);
  const prevStep = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const goToStep = useCallback((s: number) => setStep(s), []);

  return {
    quote,
    pricing,
    step,
    setProjectType,
    toggleFeature,
    setTimeline,
    setBudgetRange,
    setDescription,
    nextStep,
    prevStep,
    goToStep,
    reset,
  };
}
