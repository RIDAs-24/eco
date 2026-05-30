import type {
  ProjectType,
  ProjectTypeOption,
  FeatureKey,
  QuoteFeature,
  Timeline,
  QuoteData,
  PriceBreakdown,
} from "./types";

// ─── Project Types ────────────────────────────────────────────────────────────

export const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    key: "portfolio",
    label: "Portfolio Website",
    description: "Showcase your work with a stunning personal portfolio",
    basePrice: 800,
    baseDelivery: 7,
    icon: "🎨",
  },
  {
    key: "business",
    label: "Business Website",
    description: "Professional site to establish your online presence",
    basePrice: 2000,
    baseDelivery: 14,
    icon: "🏢",
    popular: true,
  },
  {
    key: "ecommerce",
    label: "E-commerce Store",
    description: "Full-featured online store with product management",
    basePrice: 4500,
    baseDelivery: 30,
    icon: "🛒",
  },
  {
    key: "saas",
    label: "SaaS Application",
    description: "Complete software-as-a-service product with subscriptions",
    basePrice: 8000,
    baseDelivery: 60,
    icon: "🚀",
    popular: true,
  },
  {
    key: "dashboard",
    label: "Dashboard",
    description: "Data-rich admin panel with analytics and management tools",
    basePrice: 5000,
    baseDelivery: 30,
    icon: "📊",
  },
  {
    key: "custom",
    label: "Custom Web Application",
    description: "Bespoke web application tailored to your unique requirements",
    basePrice: 6000,
    baseDelivery: 45,
    icon: "⚙️",
  },
];

// ─── Features ─────────────────────────────────────────────────────────────────

export const FEATURES: QuoteFeature[] = [
  {
    key: "auth",
    label: "Authentication",
    description: "User login, registration, OAuth, JWT sessions",
    price: 500,
    icon: "🔐",
    deliveryDays: 3,
  },
  {
    key: "adminDashboard",
    label: "Admin Dashboard",
    description: "Full admin panel with user management and controls",
    price: 1200,
    icon: "🛠️",
    deliveryDays: 7,
  },
  {
    key: "payments",
    label: "Payment Integration",
    description: "Stripe/PayPal checkout, subscriptions, invoices",
    price: 800,
    icon: "💳",
    deliveryDays: 4,
  },
  {
    key: "blog",
    label: "Blog System",
    description: "Full blogging platform with categories and SEO",
    price: 600,
    icon: "📝",
    deliveryDays: 4,
  },
  {
    key: "cms",
    label: "CMS Integration",
    description: "Headless CMS for non-technical content management",
    price: 900,
    icon: "📋",
    deliveryDays: 5,
  },
  {
    key: "ai",
    label: "AI Features",
    description: "GPT integrations, smart recommendations, AI-powered tools",
    price: 2500,
    icon: "🤖",
    deliveryDays: 10,
  },
  {
    key: "chat",
    label: "Real-time Chat",
    description: "Live messaging with WebSockets or Pusher",
    price: 1500,
    icon: "💬",
    deliveryDays: 7,
  },
  {
    key: "analytics",
    label: "Analytics",
    description: "Custom analytics dashboard with event tracking",
    price: 700,
    icon: "📈",
    deliveryDays: 4,
  },
  {
    key: "api",
    label: "API Integration",
    description: "Third-party API connections and custom REST/GraphQL API",
    price: 600,
    icon: "🔌",
    deliveryDays: 3,
  },
  {
    key: "i18n",
    label: "Multi-language",
    description: "Internationalization and localization for global reach",
    price: 400,
    icon: "🌍",
    deliveryDays: 3,
  },
];

// ─── Timeline Multipliers ─────────────────────────────────────────────────────

export const TIMELINE_OPTIONS: {
  key: Timeline;
  label: string;
  description: string;
  multiplier: number;
}[] = [
  {
    key: "rush",
    label: "Rush",
    description: "Expedited delivery (50% faster, priority queue)",
    multiplier: 1.5,
  },
  {
    key: "standard",
    label: "Standard",
    description: "Normal delivery timeline",
    multiplier: 1.0,
  },
  {
    key: "relaxed",
    label: "Flexible",
    description: "Extended timeline for lower cost",
    multiplier: 0.85,
  },
];

// ─── Pricing Engine ───────────────────────────────────────────────────────────

export function calculatePrice(quote: QuoteData): PriceBreakdown {
  if (!quote.projectType) {
    return {
      basePrice: 0,
      featuresTotal: 0,
      timelineMultiplier: 1,
      subtotal: 0,
      total: 0,
      deliveryDays: 0,
      featureBreakdown: [],
    };
  }

  const projectType = PROJECT_TYPES.find((p) => p.key === quote.projectType)!;
  const timelineOption = TIMELINE_OPTIONS.find(
    (t) => t.key === quote.timeline
  )!;

  const basePrice = projectType.basePrice;

  const featureBreakdown = quote.selectedFeatures.map((fKey) => {
    const feature = FEATURES.find((f) => f.key === fKey)!;
    return { label: feature.label, price: feature.price };
  });

  const featuresTotal = featureBreakdown.reduce((sum, f) => sum + f.price, 0);
  const subtotal = basePrice + featuresTotal;
  const total = Math.round(subtotal * timelineOption.multiplier);

  const baseDelivery = projectType.baseDelivery;
  const featureDelivery = quote.selectedFeatures.reduce((sum, fKey) => {
    const feature = FEATURES.find((f) => f.key === fKey)!;
    return sum + feature.deliveryDays;
  }, 0);

  // Timeline affects delivery days
  let deliveryDays = baseDelivery + featureDelivery;
  if (quote.timeline === "rush") {
    deliveryDays = Math.ceil(deliveryDays * 0.65);
  } else if (quote.timeline === "relaxed") {
    deliveryDays = Math.ceil(deliveryDays * 1.3);
  }

  return {
    basePrice,
    featuresTotal,
    timelineMultiplier: timelineOption.multiplier,
    subtotal,
    total,
    deliveryDays,
    featureBreakdown,
  };
}

// ─── Formatting Helpers ───────────────────────────────────────────────────────

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDelivery(days: number): string {
  if (days < 7) return `${days} day${days === 1 ? "" : "s"}`;
  if (days < 30) {
    const weeks = Math.round(days / 7);
    return `${weeks} week${weeks === 1 ? "" : "s"}`;
  }
  const months = Math.round(days / 30);
  return `${months} month${months === 1 ? "" : "s"}`;
}

export function getProjectTypeLabel(key: ProjectType): string {
  return PROJECT_TYPES.find((p) => p.key === key)?.label ?? key;
}

export function getFeatureLabel(key: FeatureKey): string {
  return FEATURES.find((f) => f.key === key)?.label ?? key;
}
