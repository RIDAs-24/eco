import type { Lead, QuoteHistory } from "./types";

const LEADS_KEY = "scopeiq_leads";
const QUOTE_HISTORY_KEY = "scopeiq_quote_history";
const SETTINGS_KEY = "scopeiq_settings";

function isClient(): boolean {
  return typeof window !== "undefined";
}

function getItem<T>(key: string, fallback: T): T {
  if (!isClient()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error("Storage error");
  }
}

// ─── Leads ────────────────────────────────────────────────────────────────────

export function getLeads(): Lead[] {
  return getItem<Lead[]>(LEADS_KEY, []);
}

export function saveLead(lead: Lead): void {
  const leads = getLeads();
  const existing = leads.findIndex((l) => l.id === lead.id);
  if (existing >= 0) {
    leads[existing] = { ...lead, updatedAt: new Date().toISOString() };
  } else {
    leads.unshift({ ...lead, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  setItem(LEADS_KEY, leads);
}

export function updateLead(id: string, updates: Partial<Lead>): void {
  const leads = getLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx >= 0) {
    leads[idx] = { ...leads[idx], ...updates, updatedAt: new Date().toISOString() };
    setItem(LEADS_KEY, leads);
  }
}

export function deleteLead(id: string): void {
  const leads = getLeads().filter((l) => l.id !== id);
  setItem(LEADS_KEY, leads);
}

export function getLeadById(id: string): Lead | undefined {
  return getLeads().find((l) => l.id === id);
}

// ─── Quote History ────────────────────────────────────────────────────────────

export function getQuoteHistory(): QuoteHistory[] {
  return getItem<QuoteHistory[]>(QUOTE_HISTORY_KEY, []);
}

export function saveQuoteHistory(quote: QuoteHistory): void {
  const history = getQuoteHistory();
  history.unshift(quote);
  // Keep max 50 quotes
  setItem(QUOTE_HISTORY_KEY, history.slice(0, 50));
}

export function clearQuoteHistory(): void {
  setItem(QUOTE_HISTORY_KEY, []);
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export function getSettings<T>(fallback: T): T {
  return getItem<T>(SETTINGS_KEY, fallback);
}

export function saveSettings<T>(settings: T): void {
  setItem(SETTINGS_KEY, settings);
}

// ─── Seed demo data ───────────────────────────────────────────────────────────

export function seedDemoData(): void {
  if (!isClient()) return;
  const existing = getLeads();
  if (existing.length > 0) return;

  const demoLeads: Lead[] = [
    {
      id: "demo-1",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      status: "won",
      client: { name: "Sarah Johnson", email: "sarah@techcorp.io", company: "TechCorp", phone: "+1 555-0101" },
      quote: { projectType: "saas", selectedFeatures: ["auth", "payments", "adminDashboard"], timeline: "standard", budgetRange: [8000, 15000], description: "B2B SaaS for project management" },
      pricing: { basePrice: 8000, featuresTotal: 2500, timelineMultiplier: 1, subtotal: 10500, total: 10500, deliveryDays: 70, featureBreakdown: [{ label: "Authentication", price: 500 }, { label: "Admin Dashboard", price: 1200 }, { label: "Payment Integration", price: 800 }] },
      notes: "Client loved the proposal. Signed off on full scope.",
    },
    {
      id: "demo-2",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      status: "negotiating",
      client: { name: "Marcus Chen", email: "m.chen@digitalwave.com", company: "Digital Wave Agency", phone: "+1 555-0202" },
      quote: { projectType: "ecommerce", selectedFeatures: ["auth", "payments", "cms", "analytics"], timeline: "rush", budgetRange: [5000, 10000], description: "Fashion e-commerce with CMS" },
      pricing: { basePrice: 4500, featuresTotal: 2800, timelineMultiplier: 1.5, subtotal: 7300, total: 10950, deliveryDays: 23, featureBreakdown: [{ label: "Authentication", price: 500 }, { label: "Payment Integration", price: 800 }, { label: "CMS Integration", price: 900 }, { label: "Analytics", price: 600 }] },
      notes: "Price sensitive. Offered 10% discount for 3-month retainer.",
    },
    {
      id: "demo-3",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: "new",
      client: { name: "Priya Sharma", email: "priya@startupvault.io", company: "StartupVault" },
      quote: { projectType: "dashboard", selectedFeatures: ["auth", "analytics", "api"], timeline: "standard", budgetRange: [5000, 8000], description: "Internal analytics dashboard for SaaS metrics" },
      pricing: { basePrice: 5000, featuresTotal: 1800, timelineMultiplier: 1, subtotal: 6800, total: 6800, deliveryDays: 37, featureBreakdown: [{ label: "Authentication", price: 500 }, { label: "Analytics", price: 700 }, { label: "API Integration", price: 600 }] },
      notes: "",
    },
    {
      id: "demo-4",
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      status: "lost",
      client: { name: "Alex Rivera", email: "alex@builtbetter.co", company: "Built Better Co." },
      quote: { projectType: "business", selectedFeatures: ["auth", "blog"], timeline: "relaxed", budgetRange: [1000, 3000], description: "Company website with blog" },
      pricing: { basePrice: 2000, featuresTotal: 1100, timelineMultiplier: 0.85, subtotal: 3100, total: 2635, deliveryDays: 24, featureBreakdown: [{ label: "Authentication", price: 500 }, { label: "Blog System", price: 600 }] },
      notes: "Went with a cheaper template solution. Follow up in Q2.",
    },
    {
      id: "demo-5",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      status: "contacted",
      client: { name: "Jordan Blake", email: "j.blake@novaventures.com", company: "Nova Ventures" },
      quote: { projectType: "custom", selectedFeatures: ["auth", "ai", "chat", "payments"], timeline: "standard", budgetRange: [10000, 20000], description: "AI-powered marketplace platform" },
      pricing: { basePrice: 6000, featuresTotal: 5300, timelineMultiplier: 1, subtotal: 11300, total: 11300, deliveryDays: 72, featureBreakdown: [{ label: "Authentication", price: 500 }, { label: "AI Features", price: 2500 }, { label: "Real-time Chat", price: 1500 }, { label: "Payment Integration", price: 800 }] },
      notes: "Had discovery call. Very interested. Sending revised scope.",
    },
  ];

  setItem(LEADS_KEY, demoLeads);
}
