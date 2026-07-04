"use client";

import { motion } from "framer-motion";
import { Clock, CreditCard, Shield, Heart } from "lucide-react";

const highlights = [
  {
    icon: Clock,
    label: "Timeline",
    value: "Launch 3–4 Days · Growth 5–7 Days",
    color: "var(--indigo)",
    bg: "rgba(79, 70, 229, 0.08)",
  },
  {
    icon: CreditCard,
    label: "Payment Terms",
    value: "50% Advance · 50% On Delivery",
    color: "var(--violet)",
    bg: "rgba(124, 58, 237, 0.08)",
  },
  {
    icon: Shield,
    label: "Consultation",
    value: "Free Call Before You Commit",
    color: "var(--teal)",
    bg: "rgba(20, 184, 166, 0.08)",
  },
  {
    icon: Heart,
    label: "Support",
    value: "Dedicated Support on Both Plans",
    color: "var(--pink)",
    bg: "rgba(236, 72, 153, 0.08)",
  },
];

export default function HighlightsStrip() {
  return (
    <section id="highlights" className="section-padding bg-panel">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -3 }}
              className="flex flex-col items-start gap-3.5 p-6 rounded-2xl bg-white border border-hairline shadow-card hover:shadow-card-hover transition-all"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: item.bg }}
              >
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <div>
                <p className="text-[0.75rem] font-bold uppercase tracking-wider text-muted mb-1">
                  {item.label}
                </p>
                <p className="text-[0.875rem] font-semibold text-ink leading-snug">
                  {item.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
