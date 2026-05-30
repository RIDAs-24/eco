import type { Lead } from "./types";
import { formatUSD, getProjectTypeLabel, getFeatureLabel } from "./pricing";
import { formatDate } from "./utils";

export function exportLeadsCSV(leads: Lead[]): void {
  const headers = [
    "ID",
    "Date",
    "Status",
    "Client Name",
    "Email",
    "Company",
    "Project Type",
    "Features",
    "Timeline",
    "Total (USD)",
    "Delivery Days",
    "Notes",
  ];

  const rows = leads.map((l) => [
    l.id,
    formatDate(l.createdAt),
    l.status,
    l.client.name,
    l.client.email,
    l.client.company || "",
    l.quote.projectType ? getProjectTypeLabel(l.quote.projectType) : "",
    l.quote.selectedFeatures.map(getFeatureLabel).join("; "),
    l.quote.timeline,
    l.pricing.total.toString(),
    l.pricing.deliveryDays.toString(),
    `"${l.notes.replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ScopeIQ-Leads-${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
