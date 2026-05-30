"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Full-Stack Developer",
    company: "Freelance",
    avatar: "SM",
    rating: 5,
    text: "ScopeIQ completely changed how I handle new client inquiries. I used to spend 2-3 hours writing custom proposals — now I do it in 5 minutes. My closing rate went up by 40%.",
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    name: "Marcus Chen",
    role: "Agency Owner",
    company: "Pixels & Code Studio",
    avatar: "MC",
    rating: 5,
    text: "The PDF proposals are stunning. Clients always comment on how professional they look. We've used ScopeIQ for every new project pitch for the last 6 months.",
    gradient: "from-cyan-500 to-indigo-500",
  },
  {
    name: "Priya Sharma",
    role: "UX Designer & Developer",
    company: "Indie Hacker",
    avatar: "PS",
    rating: 5,
    text: "The lead tracking dashboard is incredible. I can see exactly where every potential client is in the pipeline. Won a $12k project last month that I almost lost track of.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    name: "Jordan Blake",
    role: "Tech Lead",
    company: "Nova Digital Agency",
    avatar: "JB",
    rating: 5,
    text: "We switched from custom spreadsheets to ScopeIQ. The analytics dashboard alone pays for itself — we realized we were undercharging for e-commerce projects by 30%.",
    gradient: "from-emerald-500 to-cyan-500",
  },
  {
    name: "Alex Rivera",
    role: "React Developer",
    company: "Freelance",
    avatar: "AR",
    rating: 5,
    text: "The pricing engine is so well thought out. Rush, standard, and flexible timeline multipliers mean I can show clients what they get at different price points. Game changer.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    name: "Nina Patel",
    role: "Co-founder",
    company: "Codesmith Agency",
    avatar: "NP",
    rating: 5,
    text: "Went from losing deals because of slow responses to sending proposals within minutes of a call. ScopeIQ makes us look like a team of 20 when we're only 3.",
    gradient: "from-pink-500 to-rose-500",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative bg-[#050510]">
      <div className="absolute inset-0 bg-dot opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold mb-4"
          >
            <Star className="w-3 h-3 fill-current" />
            LOVED BY FREELANCERS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4"
          >
            Trusted by 2,400+ creators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg"
          >
            Join freelancers and agencies who close deals faster with ScopeIQ
          </motion.p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="break-inside-avoid glass-card rounded-2xl p-6 border border-white/5"
            >
              <Quote className="w-6 h-6 text-indigo-500/50 mb-3" />
              <p className="text-sm text-white/70 leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-xs font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">
                    {t.role} · {t.company}
                  </div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3 h-3 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
