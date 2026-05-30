import type { Metadata } from "next";
import { QuoteWizard } from "@/components/quote/QuoteWizard";

export const metadata: Metadata = {
  title: "Generate Quote — ScopeIQ",
  description:
    "Create a professional project quote in minutes. Select your project type, features, timeline, and download a branded PDF proposal instantly.",
};

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-[#050510] pt-24 pb-16">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute top-32 left-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-32 right-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Generate a{" "}
            <span className="gradient-text">Professional Quote</span>
          </h1>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            Answer a few questions and get a detailed price estimate with a downloadable PDF proposal.
          </p>
        </div>

        <QuoteWizard />
      </div>
    </div>
  );
}
