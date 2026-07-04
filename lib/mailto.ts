/**
 * Builds a mailto: link with a pre-filled subject and body specific to each plan.
 * This ensures every inquiry email arrives pre-labeled with which plan the client wants.
 *
 * Future upgrade: Could be swapped for a proper contact form + email API route
 * using Resend, if inbox volume grows and mailto's reliance on a configured
 * default mail client becomes a limitation.
 */

const EMAIL = "himanshuch.dev@gmail.com";

interface MailtoOptions {
  plan: "launch" | "growth";
}

export function buildMailto({ plan }: MailtoOptions): string {
  const configs = {
    launch: {
      subject: "Interested in the Website Launch Package (₹16,000)",
      body: `Hi Himanshu,\r\n\r\nI'm interested in the Website Launch package. Here are a few details about my project:\r\n\r\nBusiness name:\r\nWebsite goal:\r\nTimeline:\r\n\r\nThanks!`,
    },
    growth: {
      subject: "Interested in the Business Growth Package (₹22,999)",
      body: `Hi Himanshu,\r\n\r\nI'm interested in the Business Growth package. Here are a few details about my project:\r\n\r\nBusiness name:\r\nWebsite goal:\r\nTimeline:\r\nCurrent website (if any):\r\n\r\nThanks!`,
    },
  };

  const { subject, body } = configs[plan];

  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildContactMailto(): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent("New Project Inquiry — Buildstack")}&body=${encodeURIComponent("Hi Himanshu,\r\n\r\nI'd like to discuss a project. Here are some details:\r\n\r\nBusiness name:\r\nProject details:\r\n\r\nThanks!")}`;
}

export const PORTFOLIO_URL = "https://codexhimanshu.xyz/";
export const EMAIL_ADDRESS = EMAIL;
