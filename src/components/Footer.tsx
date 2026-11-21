import React from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

function FooterComponent() {
  return (
    <footer
      data-nosnippet="true"
      className="relative bg-background overflow-hidden transition-colors duration-300 pt-0 pb-40 md:pb-16"
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Large CTA Card */}
        <div className="bg-secondary/50 dark:bg-secondary/20 rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-14 md:p-24 text-center border border-border relative overflow-hidden group shadow-2xl hover:border-[var(--highlight)]/30 transition-all duration-500 mt-12">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[var(--highlight)] blur-[120px] opacity-20 dark:opacity-10 group-hover:opacity-40 dark:group-hover:opacity-20 transition-opacity duration-1000 rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--highlight)]/30 bg-[var(--highlight)]/10 px-5 py-2 text-xs md:text-sm text-[var(--highlight)] mb-8 backdrop-blur-sm shadow-[0_0_15px_-5px_var(--highlight)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--highlight)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--highlight)]" />
              </span>
              <span className="font-display font-medium tracking-wide">
                OPEN TO ENGINEERING OPPORTUNITIES
              </span>
            </div>

            {/* Huge Headline */}
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-display font-medium tracking-tighter mb-10 md:mb-12 leading-[0.9] text-foreground">
              Let’s build <br />
              <span className="text-muted-foreground group-hover:text-[var(--highlight)] transition-colors duration-500">
                useful software.
              </span>
            </h2>

            {/* CTA Button */}
            <Link
              href="/contact"
              prefetch={true}
              className="inline-flex items-center gap-3 px-8 md:px-12 py-4 md:py-6 rounded-full bg-[var(--highlight)] text-black font-semibold text-base sm:text-lg md:text-xl shadow-[0_0_20px_-5px_var(--highlight)] hover:shadow-[0_0_35px_-5px_var(--highlight)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Get in Touch
              <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 md:pt-16 border-t border-border mt-16 text-xs sm:text-sm text-muted-foreground font-display">
          <div className="flex items-center gap-2 text-center md:text-left">
            © 2026 {PERSONAL_INFO.name.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-6">
            {PERSONAL_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--highlight)] transition-colors uppercase tracking-wider font-medium flex items-center gap-1"
              >
                {s.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export const Footer = React.memo(FooterComponent);
