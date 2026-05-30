import type { Lead, AnalyticsData } from "./types";
import { formatUSD } from "./pricing";

export function computeAnalytics(leads: Lead[]): AnalyticsData {
  const total = leads.length;
  const won = leads.filter((l) => l.status === "won").length;
  const lost = leads.filter((l) => l.status === "lost").length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const contacted = leads.filter((l) => l.status === "contacted").length;
  const negotiating = leads.filter((l) => l.status === "negotiating").length;

  const closedLeads = won + lost;
  const conversionRate = closedLeads > 0 ? Math.round((won / closedLeads) * 100) : 0;

  const wonLeads = leads.filter((l) => l.status === "won");
  const totalRevenue = wonLeads.reduce((sum, l) => sum + l.pricing.total, 0);
  const avgDeal = wonLeads.length > 0 ? Math.round(totalRevenue / wonLeads.length) : 0;

  // All active leads (not lost) contribute to pipeline
  const pipelineLeads = leads.filter((l) => l.status !== "lost" && l.status !== "won");
  const projectedRevenue = totalRevenue + pipelineLeads.reduce((sum, l) => sum + l.pricing.total * 0.5, 0);

  // Revenue by month (last 6 months)
  const now = new Date();
  const revenueByMonth = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const monthLabel = d.toLocaleString("en-US", { month: "short" });
    const monthLeads = leads.filter((l) => {
      const created = new Date(l.createdAt);
      return (
        created.getFullYear() === d.getFullYear() &&
        created.getMonth() === d.getMonth()
      );
    });
    const revenue = monthLeads
      .filter((l) => l.status === "won")
      .reduce((sum, l) => sum + l.pricing.total, 0);
    return { month: monthLabel, revenue, leads: monthLeads.length };
  });

  // Project type distribution
  const typeMap: Record<string, number> = {};
  leads.forEach((l) => {
    if (l.quote.projectType) {
      typeMap[l.quote.projectType] = (typeMap[l.quote.projectType] ?? 0) + 1;
    }
  });

  const typeColors: Record<string, string> = {
    portfolio: "#8b5cf6",
    business: "#06b6d4",
    ecommerce: "#10b981",
    saas: "#f59e0b",
    dashboard: "#ef4444",
    custom: "#6366f1",
  };

  const typeLabels: Record<string, string> = {
    portfolio: "Portfolio",
    business: "Business",
    ecommerce: "E-commerce",
    saas: "SaaS",
    dashboard: "Dashboard",
    custom: "Custom",
  };

  const projectTypeDistribution = Object.entries(typeMap).map(([key, value]) => ({
    name: typeLabels[key] ?? key,
    value,
    color: typeColors[key] ?? "#6366f1",
  }));

  // Conversion funnel
  const funnelData = [
    { stage: "New Leads", count: newLeads, percentage: total > 0 ? Math.round((newLeads / total) * 100) : 0 },
    { stage: "Contacted", count: contacted, percentage: total > 0 ? Math.round((contacted / total) * 100) : 0 },
    { stage: "Negotiating", count: negotiating, percentage: total > 0 ? Math.round((negotiating / total) * 100) : 0 },
    { stage: "Won", count: won, percentage: total > 0 ? Math.round((won / total) * 100) : 0 },
  ];

  return {
    totalLeads: total,
    newLeads,
    contacted,
    negotiating,
    won,
    lost,
    conversionRate,
    totalRevenue,
    projectedRevenue: Math.round(projectedRevenue),
    averageDealSize: avgDeal,
    revenueByMonth,
    projectTypeDistribution,
    funnelData,
  };
}
