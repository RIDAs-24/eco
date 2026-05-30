import type { Lead } from "./types";
import { formatUSD, getProjectTypeLabel, getFeatureLabel, formatDelivery } from "./pricing";
import { formatDate } from "./utils";

// ─── PDF Generation using jsPDF ───────────────────────────────────────────────

export async function generateQuotePDF(lead: Lead): Promise<void> {
  // Dynamic import to prevent SSR issues
  const { default: jsPDF } = await import("jspdf");

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  // ── Colors ────────────────────────────────────────────────────────────────
  const purple = [99, 102, 241] as [number, number, number];
  const dark = [15, 15, 25] as [number, number, number];
  const gray = [107, 114, 128] as [number, number, number];
  const lightGray = [243, 244, 246] as [number, number, number];
  const white = [255, 255, 255] as [number, number, number];
  const green = [16, 185, 129] as [number, number, number];

  let y = 0;

  // ── Header Background ─────────────────────────────────────────────────────
  doc.setFillColor(...dark);
  doc.rect(0, 0, pageWidth, 55, "F");

  // ── Logo / Brand ──────────────────────────────────────────────────────────
  // DQ Logo mark (geometric square)
  doc.setFillColor(...purple);
  doc.roundedRect(margin, 12, 20, 20, 3, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...white);
  doc.text("DQ", margin + 10, 25, { align: "center" });

  // Brand name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...white);
  doc.text("ScopeIQ", margin + 24, 20);

  // Tagline
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(180, 180, 200);
  doc.text("Smart Project Scoping & Instant Quotes", margin + 24, 27);

  // ── Document Title ────────────────────────────────────────────────────────
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...white);
  doc.text("PROJECT QUOTATION", pageWidth - margin, 20, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(180, 180, 200);
  doc.text(`Quote #${lead.id.slice(0, 8).toUpperCase()}`, pageWidth - margin, 27, { align: "right" });
  doc.text(`Date: ${formatDate(lead.createdAt)}`, pageWidth - margin, 33, { align: "right" });

  y = 65;

  // ── Client Info Block ─────────────────────────────────────────────────────
  doc.setFillColor(...lightGray);
  doc.roundedRect(margin, y, contentWidth, 32, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...gray);
  doc.text("PREPARED FOR", margin + 6, y + 8);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...dark);
  doc.text(lead.client.name, margin + 6, y + 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...gray);
  doc.text(lead.client.company || "—", margin + 6, y + 23);
  doc.text(lead.client.email, margin + 6, y + 29);

  if (lead.client.phone) {
    doc.text(lead.client.phone, margin + 80, y + 29);
  }

  y += 42;

  // ── Project Summary ───────────────────────────────────────────────────────
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...dark);
  doc.text("Project Summary", margin, y);

  doc.setDrawColor(...purple);
  doc.setLineWidth(0.5);
  doc.line(margin, y + 3, margin + contentWidth, y + 3);
  y += 10;

  // Project Type
  doc.setFillColor(...lightGray);
  doc.roundedRect(margin, y, contentWidth, 12, 2, 2, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...gray);
  doc.text("Project Type", margin + 4, y + 5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...dark);
  doc.text(
    lead.quote.projectType ? getProjectTypeLabel(lead.quote.projectType) : "—",
    margin + 4,
    y + 10
  );
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...gray);
  doc.text("Timeline", margin + 80, y + 5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...dark);
  doc.text(
    `${lead.quote.timeline.charAt(0).toUpperCase() + lead.quote.timeline.slice(1)} — ${formatDelivery(lead.pricing.deliveryDays)}`,
    margin + 80,
    y + 10
  );
  y += 18;

  // Description
  if (lead.quote.description) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...gray);
    doc.text("Project Description", margin, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...dark);
    const descLines = doc.splitTextToSize(lead.quote.description, contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 5 + 6;
  }

  // ── Features ──────────────────────────────────────────────────────────────
  if (lead.quote.selectedFeatures.length > 0) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...dark);
    doc.text("Selected Features", margin, y);
    doc.setDrawColor(...purple);
    doc.line(margin, y + 3, margin + contentWidth, y + 3);
    y += 10;

    lead.quote.selectedFeatures.forEach((fKey, i) => {
      const label = getFeatureLabel(fKey);
      const fPrice = lead.pricing.featureBreakdown.find((f) => f.label === label)?.price ?? 0;

      if (i % 2 === 0) {
        doc.setFillColor(...lightGray);
      } else {
        doc.setFillColor(...white);
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...dark);
      doc.text(`• ${label}`, margin + 4, y);
      doc.setTextColor(...purple);
      doc.text(formatUSD(fPrice), pageWidth - margin, y, { align: "right" });
      y += 7;
    });

    y += 4;
  }

  // ── Price Breakdown ───────────────────────────────────────────────────────
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...dark);
  doc.text("Price Breakdown", margin, y);
  doc.setDrawColor(...purple);
  doc.line(margin, y + 3, margin + contentWidth, y + 3);
  y += 10;

  const addRow = (label: string, value: string, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(10);
    doc.setTextColor(bold ? (dark as unknown as string) : (gray as unknown as string));
    doc.setTextColor(bold ? dark[0] : gray[0], bold ? dark[1] : gray[1], bold ? dark[2] : gray[2]);
    doc.text(label, margin + 4, y);
    doc.text(value, pageWidth - margin, y, { align: "right" });
    y += 7;
  };

  addRow("Base Price", formatUSD(lead.pricing.basePrice));
  addRow("Features Total", formatUSD(lead.pricing.featuresTotal));

  if (lead.pricing.timelineMultiplier !== 1) {
    const label =
      lead.pricing.timelineMultiplier > 1
        ? `Rush Surcharge (+${Math.round((lead.pricing.timelineMultiplier - 1) * 100)}%)`
        : `Flexible Discount (${Math.round((lead.pricing.timelineMultiplier - 1) * 100)}%)`;
    const diff = lead.pricing.total - lead.pricing.subtotal;
    addRow(label, (diff >= 0 ? "+" : "") + formatUSD(diff));
  }

  // Total
  y += 2;
  doc.setFillColor(...purple);
  doc.roundedRect(margin, y, contentWidth, 14, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...white);
  doc.text("TOTAL ESTIMATE", margin + 6, y + 9);
  doc.text(formatUSD(lead.pricing.total), pageWidth - margin - 6, y + 9, { align: "right" });
  y += 22;

  // Delivery
  doc.setFillColor(240, 253, 250);
  doc.roundedRect(margin, y, contentWidth, 12, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...green);
  doc.text(
    `⏱  Estimated Delivery: ${formatDelivery(lead.pricing.deliveryDays)}`,
    margin + 6,
    y + 8
  );
  y += 20;

  // ── Notes ─────────────────────────────────────────────────────────────────
  if (lead.notes) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...dark);
    doc.text("Notes", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...gray);
    const noteLines = doc.splitTextToSize(lead.notes, contentWidth);
    doc.text(noteLines, margin, y);
    y += noteLines.length * 5 + 6;
  }

  // ── Footer ────────────────────────────────────────────────────────────────
  doc.setFillColor(...dark);
  doc.rect(0, pageHeight - 20, pageWidth, 20, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(180, 180, 200);
  doc.text("ScopeIQ — Smart Project Scoping & Instant Quotes", margin, pageHeight - 12);
  doc.text("contact@scopeiq.dev  |  www.scopeiq.dev", pageWidth - margin, pageHeight - 12, { align: "right" });

  // ── Terms ─────────────────────────────────────────────────────────────────
  doc.setFontSize(7);
  doc.setTextColor(150, 150, 170);
  doc.text(
    "This quote is valid for 30 days. Final pricing may vary based on scope adjustments. 50% deposit required to begin.",
    pageWidth / 2,
    pageHeight - 6,
    { align: "center" }
  );

  // ── Save ──────────────────────────────────────────────────────────────────
  doc.save(`ScopeIQ-Quote-${lead.client.name.replace(/\s/g, "-")}-${lead.id.slice(0, 6)}.pdf`);
}
