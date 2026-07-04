"use client";

import { motion } from "framer-motion";
import { Sparkles, Clock, CreditCard, Phone } from "lucide-react";
import { PORTFOLIO_URL } from "@/lib/mailto";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const trustItems = [
  { icon: Clock, label: "24hr Response" },
  { icon: CreditCard, label: "50% Advance / 50% on Delivery" },
  { icon: Phone, label: "Free Consultation Call" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden pt-[72px]">
      {/* Decorative gradient blobs */}
      <div
        className="gradient-blob"
        style={{
          width: 600,
          height: 600,
          background: "var(--grad-brand)",
          top: -120,
          right: -200,
          opacity: 0.12,
        }}
      />
      <div
        className="gradient-blob"
        style={{
          width: 500,
          height: 500,
          background:
            "linear-gradient(135deg, var(--sky) 0%, var(--teal) 100%)",
          bottom: -100,
          left: -150,
          opacity: 0.1,
        }}
      />

      {/* Dot grid accent */}
      <div
        className="dot-grid absolute top-0 right-0 pointer-events-none"
        style={{
          width: 320,
          height: 320,
          opacity: 0.5,
          maskImage:
            "radial-gradient(ellipse at top right, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at top right, black 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 md:px-8 py-12 md:py-20">
        <div className="max-w-[720px]">
          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-panel border border-hairline mb-6"
          >
            <Sparkles size={14} className="text-violet" />
            <span className="text-[0.8125rem] font-medium text-ink-soft">
              Web Design & Development
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-heading font-extrabold text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] leading-[1.08] tracking-tight text-ink mb-6"
          >
            Websites that launch fast{" "}
            <span className="gradient-text-brand">& grow your business</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-[1.0625rem] md:text-[1.1875rem] text-ink-soft leading-relaxed max-w-[560px] mb-8"
          >
            Professional, conversion-ready websites for small businesses —
            complete with hosting, support, and growth tools. No surprises, just
            results.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-wrap gap-3.5"
          >
            <a href="#pricing" className="btn-base btn-primary">
              View Packages
            </a>
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-ghost"
            >
              See Portfolio
            </a>
          </motion.div>

          {/* Trust Row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="flex flex-wrap gap-5 mt-12 pt-8 border-t border-hairline"
          >
            {trustItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-panel border border-hairline flex items-center justify-center">
                  <item.icon size={15} className="text-indigo" />
                </div>
                <span className="text-[0.8125rem] font-medium text-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
