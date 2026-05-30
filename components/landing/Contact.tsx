"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Mail, MessageSquare, CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { GradientButton } from "@/components/ui/GradientButton";
import Link from "next/link";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    // Simulate send (no actual email in MVP)
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Contact form:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="py-24 relative bg-[#050510]">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-900/20 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA banner above contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 p-1 mb-20 shadow-2xl shadow-indigo-500/20"
        >
          <div className="rounded-[22px] bg-gradient-to-r from-indigo-950 to-violet-950 px-8 py-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.15),transparent)]" />
            <h2 className="relative text-3xl sm:text-4xl font-black text-white mb-4">
              Ready to quote smarter?
            </h2>
            <p className="relative text-white/60 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of freelancers who send professional proposals and close more deals with ScopeIQ.
            </p>
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/quote">
                <GradientButton size="lg" icon={<Zap className="w-4 h-4" />} id="contact-cta-quote">
                  Generate Your First Quote
                  <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </Link>
              <Link href="/dashboard">
                <GradientButton variant="outline" size="lg" id="contact-cta-dashboard">
                  View Dashboard
                </GradientButton>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Contact form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black text-white mb-4">Get in touch</h2>
            <p className="text-white/50 mb-8 leading-relaxed">
              Have questions about ScopeIQ? Want to partner with us or suggest a feature?
              We&apos;d love to hear from you.
            </p>
            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email us", value: "hello@scopeiq.dev" },
                { icon: MessageSquare, label: "Response time", value: "Within 24 hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/40">{item.label}</div>
                    <div className="text-sm font-semibold text-white">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 border border-white/5"
          >
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Message sent!</h3>
                <p className="text-white/50 text-sm">We&apos;ll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-indigo-400 text-sm hover:text-indigo-300 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">
                    Your Name
                  </label>
                  <input
                    {...register("name")}
                    id="contact-name"
                    placeholder="John Smith"
                    className={cn(
                      "w-full rounded-xl border bg-white/3 px-4 py-2.5 text-sm text-white placeholder-white/25",
                      "focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all",
                      errors.name ? "border-red-500/50" : "border-white/10 focus:border-indigo-500/40"
                    )}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">
                    Email Address
                  </label>
                  <input
                    {...register("email")}
                    id="contact-email"
                    type="email"
                    placeholder="john@company.com"
                    className={cn(
                      "w-full rounded-xl border bg-white/3 px-4 py-2.5 text-sm text-white placeholder-white/25",
                      "focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all",
                      errors.email ? "border-red-500/50" : "border-white/10 focus:border-indigo-500/40"
                    )}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">
                    Message
                  </label>
                  <textarea
                    {...register("message")}
                    id="contact-message"
                    placeholder="Tell us about your project or question..."
                    rows={4}
                    className={cn(
                      "w-full rounded-xl border bg-white/3 px-4 py-2.5 text-sm text-white placeholder-white/25 resize-none",
                      "focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all",
                      errors.message ? "border-red-500/50" : "border-white/10 focus:border-indigo-500/40"
                    )}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>
                  )}
                </div>
                <GradientButton
                  type="submit"
                  loading={isSubmitting}
                  className="w-full"
                  icon={<Send className="w-4 h-4" />}
                  id="contact-submit"
                >
                  Send Message
                </GradientButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
