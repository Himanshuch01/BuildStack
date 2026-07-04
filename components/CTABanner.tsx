"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buildContactMailto, PORTFOLIO_URL } from "@/lib/mailto";

export default function CTABanner() {
  return (
    <section className="section-padding">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl px-8 py-14 md:px-16 md:py-20"
          style={{ background: "var(--grad-brand)" }}
        >
          {/* Decorative circles */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 max-w-[580px]">
            <h2 className="font-heading font-extrabold text-[1.75rem] md:text-[2.25rem] text-white leading-tight mb-4">
              Like what you see?
              <br />
              Let&apos;s build something great.
            </h2>
            <p className="text-white/75 text-[1rem] md:text-[1.0625rem] leading-relaxed mb-8">
              Every plan is a complete package — no hidden costs, no add-on
              surprises. Reach out and let&apos;s talk about your project.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base bg-transparent text-white border-[1.5px] border-white/30 hover:border-white/60 hover:bg-white/10 transition-all"
              >
                View Portfolio
              </a>
              <a
                href={buildContactMailto()}
                className="btn-base bg-white text-ink hover:bg-white/90 transition-all group"
                style={{ border: "none" }}
              >
                Get In Touch
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
