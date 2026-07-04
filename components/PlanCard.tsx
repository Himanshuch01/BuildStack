"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { buildMailto } from "@/lib/mailto";

export interface PlanCardProps {
  variant: "basic" | "premium";
  tag: string;
  title: string;
  subtitle: string;
  features: string[];
  featuresHeading?: string;
  extras: { label: string }[];
  price: string;
  recommended?: boolean;
}

export default function PlanCard({
  variant,
  tag,
  title,
  subtitle,
  features,
  featuresHeading,
  extras,
  price,
  recommended = false,
}: PlanCardProps) {
  const isBasic = variant === "basic";
  const gradientBg = isBasic ? "var(--grad-basic)" : "var(--grad-premium)";
  const checkColor = isBasic ? "var(--sky)" : "var(--violet)";
  const badgeBg = isBasic
    ? "rgba(14, 165, 233, 0.1)"
    : "rgba(124, 58, 237, 0.1)";
  const badgeText = isBasic ? "var(--sky)" : "var(--violet)";
  const plan = isBasic ? "launch" : "growth";
  const mailto = buildMailto({ plan: plan as "launch" | "growth" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4 }}
      className={`relative flex flex-col rounded-3xl overflow-hidden transition-all duration-300 ${
        recommended
          ? "gradient-border-premium shadow-elevated"
          : "border border-hairline shadow-card hover:shadow-card-hover"
      }`}
    >
      {/* Banner */}
      <div
        className="relative px-7 pt-7 pb-6"
        style={{ background: gradientBg }}
      >
        {/* Best Value ribbon */}
        {recommended && (
          <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-white">
              Best Value
            </span>
          </div>
        )}

        {/* Tag pill */}
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm mb-4">
          <span className="text-[0.75rem] font-semibold text-white">
            {tag}
          </span>
        </div>

        <h3 className="text-white font-heading font-bold text-[1.5rem] mb-1">
          {title}
        </h3>
        <p className="text-white/75 text-[0.875rem] font-medium">{subtitle}</p>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 bg-white px-7 py-7">
        {/* Features Heading */}
        {featuresHeading && (
          <p className="text-[0.8125rem] font-semibold text-ink-soft uppercase tracking-wide mb-4">
            {featuresHeading}
          </p>
        )}

        {/* Feature List */}
        <ul className="space-y-3 mb-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <div
                className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: badgeBg }}
              >
                <Check size={12} style={{ color: checkColor }} strokeWidth={3} />
              </div>
              <span className="text-[0.9375rem] text-ink-soft leading-snug">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* Extras / Also Included */}
        {extras.length > 0 && (
          <div className="border-t border-hairline pt-5 mb-6">
            <p className="text-[0.75rem] font-semibold text-muted uppercase tracking-wider mb-3">
              Also Included
            </p>
            <div className="space-y-2.5">
              {extras.map((extra) => (
                <div
                  key={extra.label}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-[0.875rem] text-ink-soft font-medium">
                    {extra.label}
                  </span>
                  <span
                    className="shrink-0 text-[0.6875rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md"
                    style={{
                      background: badgeBg,
                      color: badgeText,
                    }}
                  >
                    Included
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spacer to push price and CTA to bottom */}
        <div className="flex-1" />

        {/* Price */}
        <div className="border-t border-hairline pt-5 mb-5">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-muted mb-1.5">
            Total Investment
          </p>
          <p
            className={`font-heading font-extrabold text-[2.25rem] tracking-tight ${
              isBasic ? "gradient-text-basic" : "gradient-text-premium"
            }`}
          >
            {price}
          </p>
        </div>

        {/* CTA Button */}
        <a
          href={mailto}
          className="btn-base text-white text-center w-full py-3.5 font-semibold"
          style={{
            background: gradientBg,
            borderRadius: 14,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            (e.currentTarget as HTMLElement).style.boxShadow = isBasic
              ? "0 4px 16px rgba(14,165,233,0.3)"
              : "0 4px 16px rgba(124,58,237,0.3)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
          }}
        >
          Get Started
        </a>
      </div>
    </motion.div>
  );
}
