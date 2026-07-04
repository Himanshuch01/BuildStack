"use client";

import { motion } from "framer-motion";
import { Mail, Globe, Clock } from "lucide-react";
import { EMAIL_ADDRESS, PORTFOLIO_URL } from "@/lib/mailto";

const cards = [
  {
    icon: Mail,
    label: "Email",
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    external: false,
    color: "var(--indigo)",
    bg: "rgba(79, 70, 229, 0.08)",
  },
  {
    icon: Globe,
    label: "Portfolio",
    value: "codexhimanshu.xyz",
    href: PORTFOLIO_URL,
    external: true,
    color: "var(--violet)",
    bg: "rgba(124, 58, 237, 0.08)",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 Hours",
    href: null,
    external: false,
    color: "var(--teal)",
    bg: "rgba(20, 184, 166, 0.08)",
  },
];

export default function ContactStrip() {
  return (
    <section id="contact" className="section-padding bg-panel">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, i) => {
            const Inner = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={card.href ? { y: -2 } : undefined}
                className={`flex items-center gap-4 px-6 py-5 rounded-2xl bg-white border border-hairline shadow-card transition-all ${
                  card.href
                    ? "hover:shadow-card-hover cursor-pointer"
                    : ""
                }`}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: card.bg }}
                >
                  <card.icon size={20} style={{ color: card.color }} />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.75rem] font-semibold uppercase tracking-wider text-muted mb-0.5">
                    {card.label}
                  </p>
                  <p className="text-[0.9375rem] font-semibold text-ink truncate">
                    {card.value}
                  </p>
                </div>
              </motion.div>
            );

            if (card.href) {
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="no-underline"
                >
                  {Inner}
                </a>
              );
            }

            return <div key={card.label}>{Inner}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
