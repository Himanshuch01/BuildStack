"use client";

import { motion } from "framer-motion";
import PlanCard from "./PlanCard";

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="gradient-blob"
        style={{
          width: 500,
          height: 500,
          background: "var(--grad-brand)",
          top: -150,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 0.06,
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          {/* Numbered badge */}
          <div className="inline-flex items-center gap-3 mb-5">
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[0.75rem] font-bold text-white"
              style={{ background: "var(--grad-brand)" }}
            >
              1
            </span>
            <span className="text-[0.8125rem] font-semibold uppercase tracking-wider text-muted">
              Choose Your Plan
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-[2rem] md:text-[2.75rem] text-ink mb-3">
            Pick the perfect{" "}
            <span className="gradient-text-brand">package</span>
          </h2>
          <p className="text-[1.0625rem] text-ink-soft max-w-[480px] mx-auto">
            Two ways to get started with Buildstack — no hidden costs, everything
            you need included.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[900px] mx-auto">
          <PlanCard
            variant="basic"
            tag="Affordable Start"
            title="Website Launch"
            subtitle="A solid, professional web presence"
            featuresHeading="What's Included"
            features={[
              "Landing Page Design & Development",
              "1 Year Domain + Hosting",
              "Mobile Responsive Design",
              "Contact Form",
              "SSL Security",
              "Website Deployment",
            ]}
            extras={[{ label: "30 Days Technical Support" }]}
            price="₹16,000"
          />

          <PlanCard
            variant="premium"
            tag="Recommended ⭐"
            title="Business Growth"
            subtitle="Everything you need to launch & grow"
            featuresHeading="Everything in Website Launch, Plus"
            features={[
              "Google Business Profile Setup",
              "Meta Ads Setup",
              "WhatsApp Integration",
              "Basic SEO",
              "Website Speed Optimization",
            ]}
            extras={[
              { label: "1 Year Website Maintenance" },
              { label: "Priority Support" },
            ]}
            price="₹22,999"
            recommended
          />
        </div>
      </div>
    </section>
  );
}
