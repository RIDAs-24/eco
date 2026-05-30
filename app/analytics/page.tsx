import type { Metadata } from "next";
import { AnalyticsClient } from "@/components/analytics/AnalyticsClient";

export const metadata: Metadata = {
  title: "Analytics — ScopeIQ",
  description: "Track revenue, conversion rates, and pipeline performance across your freelance projects.",
};

export default function AnalyticsPage() {
  return <AnalyticsClient />;
}
