// Shared TypeScript types for ScopeIQ

export type ProjectType =
  | "portfolio"
  | "business"
  | "ecommerce"
  | "saas"
  | "dashboard"
  | "custom";

export type FeatureKey =
  | "auth"
  | "adminDashboard"
  | "payments"
  | "blog"
  | "cms"
  | "ai"
  | "chat"
  | "analytics"
  | "api"
  | "i18n";

export type Timeline = "rush" | "standard" | "relaxed";

export type LeadStatus =
  | "new"
  | "contacted"
  | "negotiating"
  | "won"
  | "lost";

export interface QuoteFeature {
  key: FeatureKey;
  label: string;
  description: string;
  price: number;
  icon: string;
  deliveryDays: number;
}

export interface ProjectTypeOption {
  key: ProjectType;
  label: string;
  description: string;
  basePrice: number;
  baseDelivery: number; // days
  icon: string;
  popular?: boolean;
}

export interface QuoteData {
  projectType: ProjectType | null;
  selectedFeatures: FeatureKey[];
  timeline: Timeline;
  budgetRange: [number, number];
  description: string;
}

export interface ClientInfo {
  name: string;
  email: string;
  company: string;
  phone?: string;
}

export interface PriceBreakdown {
  basePrice: number;
  featuresTotal: number;
  timelineMultiplier: number;
  subtotal: number;
  total: number;
  deliveryDays: number;
  featureBreakdown: { label: string; price: number }[];
}

export interface Lead {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: LeadStatus;
  client: ClientInfo;
  quote: QuoteData;
  pricing: PriceBreakdown;
  notes: string;
  // Future: userId, assignedTo, etc.
}

export interface QuoteHistory {
  id: string;
  createdAt: string;
  quote: QuoteData;
  pricing: PriceBreakdown;
  client?: ClientInfo;
}

export interface AnalyticsData {
  totalLeads: number;
  newLeads: number;
  contacted: number;
  negotiating: number;
  won: number;
  lost: number;
  conversionRate: number;
  totalRevenue: number;
  projectedRevenue: number;
  averageDealSize: number;
  revenueByMonth: { month: string; revenue: number; leads: number }[];
  projectTypeDistribution: { name: string; value: number; color: string }[];
  funnelData: { stage: string; count: number; percentage: number }[];
}

export interface BrandingSettings {
  companyName: string;
  tagline: string;
  currency: string;
  currencySymbol: string;
  primaryColor: string;
  contactEmail: string;
  website: string;
}

// Currency support scaffold (disabled in MVP, USD only)
export type Currency = "USD"; // | "EUR" | "GBP" | "CAD" — future expansion
