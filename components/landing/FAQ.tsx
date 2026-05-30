"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Is ScopeIQ free to use?",
    a: "Yes! ScopeIQ offers a free Starter plan that lets you generate up to 5 quotes per month with PDF export. You can upgrade to Pro or Agency for unlimited quotes and advanced features.",
  },
  {
    q: "How accurate are the price estimates?",
    a: "Our pricing engine is based on real-world freelance market rates for web development projects. You can always adjust the final quote — the estimates are a starting point built from industry data. Most freelancers find the estimates accurate to within 10-15%.",
  },
  {
    q: "Can I customize the PDF with my own branding?",
    a: "On the Pro plan and above, you can add custom branding including your logo, company name, and contact details to all generated PDFs. The PDF layout is professionally designed and looks great out of the box even without customization.",
  },
  {
    q: "Does ScopeIQ store my client data?",
    a: "In the current MVP version, all data is stored locally in your browser using localStorage — nothing is sent to any server. This means your client data stays private on your device. A cloud-synced version is on our roadmap.",
  },
  {
    q: "Can I use ScopeIQ for non-web projects?",
    a: "ScopeIQ is currently optimized for web development projects (websites, SaaS, e-commerce, dashboards). We're working on adding mobile app, design, and marketing project types. You can use the 'Custom Web Application' type as a flexible option in the meantime.",
  },
  {
    q: "What happens to my data if I clear my browser?",
    a: "Since the MVP uses localStorage, clearing your browser cache will remove your leads and quote history. We recommend using the CSV Export feature regularly to back up your data. Cloud persistence is coming in the Pro roadmap.",
  },
  {
    q: "Can I share quotes directly with clients?",
    a: "Currently, you can generate and download a PDF quote to share via email. In the Pro roadmap, we're adding shareable quote links where clients can view and approve quotes online.",
  },
  {
    q: "Do you support multiple currencies?",
    a: "ScopeIQ currently uses USD ($) as the primary currency. The architecture supports multi-currency and it will be enabled in a future update. All pricing, PDFs, and analytics display in USD.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "rounded-xl border transition-all duration-200",
        open ? "border-indigo-500/30 bg-indigo-500/5" : "border-white/5 bg-white/2"
      )}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left flex items-center justify-between gap-4 p-5"
        id={`faq-${index}`}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-white">{q}</span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-white/40 flex-shrink-0 transition-transform duration-300",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm text-white/50 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative bg-[#040410]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Frequently asked questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/50"
          >
            Everything you need to know about ScopeIQ
          </motion.p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
