"use client";

import React, { useMemo } from "react";
import { TECH_STACK } from "@/data/portfolioData";

function TechMarqueeComponent() {
  const marqueeItems = useMemo(() => {
    return [...TECH_STACK, ...TECH_STACK];
  }, []);

  return (
    <section
      aria-label="Technology Stack"
      className="relative w-full overflow-hidden py-3.5 sm:py-4 border-t border-b border-white/10 bg-black z-20 select-none cursor-default"
    >
      {/* Edge gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />

      {/* Infinite scrolling row: Hardware-accelerated CSS marquee running on GPU compositor */}
      <div className="flex w-max overflow-hidden">
        <div className="animate-marquee gap-5 sm:gap-6 items-center">
          {marqueeItems.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-black text-foreground font-medium text-xs sm:text-sm hover:border-[var(--highlight)]/60 hover:bg-zinc-950 transition-colors duration-300 select-none shrink-0 shadow-sm"
            >
              {/* Official Tech Stack Icon with async decode */}
              <img
                src={tech.icon}
                alt={`${tech.name} icon`}
                className="w-5 h-5 object-contain shrink-0"
                loading="lazy"
                decoding="async"
                width={20}
                height={20}
              />
              <span className="font-sans text-xs sm:text-sm font-medium text-zinc-200">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const TechMarquee = React.memo(TechMarqueeComponent);
