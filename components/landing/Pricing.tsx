"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Zap, Star, Crown } from "lucide-react";
import { GradientButton } from "@/components/ui/GradientButton";

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for solo freelancers getting started",
    icon: Zap,
    color: "from-indigo-500/20 to-violet-500/20",
    border: "border-white/10",
    cta: "Get Started Free",
    features: [
      "5 quotes per month",
      "PDF export",
      "Basic price estimation",
      "Lead tracking (up to 20)",
      "Email support",
    ],
    missing: ["Custom branding", "Analytics dashboard", "CSV export", "Priority support"],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing freelancers and small agencies",
    icon: Star,
    color: "from-indigo-600 to-violet-700",
    border: "border-indigo-500/50",
    cta: "Start Pro Trial",
    popular: true,
    features: [
      "Unlimited quotes",
      "Branded PDF export",
      "Advanced pricing engine",
      "Unlimited leads",
      "Analytics dashboard",
      "CSV export",
      "Custom branding",
      "Priority support",
    ],
    missing: [],
  },
  {
    name: "Agency",
    price: "$79",
    period: "/month",
    description: "For established agencies with teams",
    icon: Crown,
    color: "from-violet-600/20 to-purple-700/20",
    border: "border-violet-500/30",
    cta: "Contact Sales",
    features: [
      "Everything in Pro",
      "Team members (up to 10)",
      "White-label PDFs",
      "API access",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee",
      "SSO / SAML",
    ],
    missing: [],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative bg-[#040410]">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-900/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-4"
          >
            <Star className="w-3 h-3" />
            PRICING
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg"
          >
            Start free. Upgrade when you&apos;re ready. Cancel anytime.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border ${plan.border} overflow-hidden flex flex-col ${
                plan.popular ? "scale-105 shadow-2xl shadow-indigo-500/20" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />
              )}

              <div className={`p-1 bg-gradient-to-br ${plan.color} flex-1`}>
                <div className="bg-[#08081a] rounded-xl p-6 h-full flex flex-col">
                  {plan.popular && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-4 self-start">
                      <Star className="w-3 h-3 fill-current" />
                      MOST POPULAR
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center">
                      <plan.icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <div className="font-bold text-white">{plan.name}</div>
                      <div className="text-xs text-white/40">{plan.description}</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    {plan.period && (
                      <span className="text-white/40 ml-1">{plan.period}</span>
                    )}
                  </div>

                  <ul className="space-y-2.5 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href="/quote">
                    <GradientButton
                      variant={plan.popular ? "primary" : "outline"}
                      className="w-full"
                      id={`pricing-cta-${plan.name.toLowerCase()}`}
                    >
                      {plan.cta}
                    </GradientButton>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/30 text-sm mt-8"
        >
          All plans include a 14-day free trial. No credit card required to start.
        </motion.p>
      </div>
    </section>
  );
}
