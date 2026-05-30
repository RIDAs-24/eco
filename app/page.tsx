import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Pricing } from "@/components/landing/Pricing";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { Contact } from "@/components/landing/Contact";

export const metadata: Metadata = {
  title: "ScopeIQ — Smart Project Scoping & Instant Quotes",
  description:
    "Generate professional project quotes in minutes. Manage client leads, track deals, and analyze revenue — all in one place.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />

      {/* Footer */}
      <footer className="bg-[#040410] border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <span className="text-[10px] font-black text-white">DQ</span>
              </div>
              <div>
                <span className="text-sm font-bold text-white">ScopeIQ</span>
                <span className="text-xs text-white/30 ml-2">Smart Project Scoping & Instant Quotes</span>
              </div>
            </div>
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} ScopeIQ. All rights reserved. Built for freelancers who close deals.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
