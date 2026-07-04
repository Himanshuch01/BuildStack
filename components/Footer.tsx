import Logo from "./Logo";
import { PORTFOLIO_URL } from "@/lib/mailto";

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left */}
          <div>
            <p className="text-[0.9375rem] font-semibold text-ink mb-1">
              Thank you for considering Buildstack.
            </p>
            <p className="text-[0.8125rem] text-muted">
              We look forward to building something exceptional together.
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-[0.875rem] text-ink">
                Buildstack
              </span>
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.75rem] text-indigo hover:text-violet transition-colors"
              >
                codexhimanshu.xyz
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
