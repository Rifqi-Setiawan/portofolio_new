"use client";

import React, { useRef, useMemo } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { useScrollProgress } from "@/hooks/useScrollProgress";

function ScrollRevealAboutComponent() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { entryProgress, exitProgress } = useScrollProgress(headingRef, {
    entryStartRatio: 0.96,
    entryEndRatio: 0.68,
    exitStartRatio: 0.20,
  });

  const fullText = `I'm ${PERSONAL_INFO.name}, dedicated to turning complex data into actionable insight and engineering ideas into scalable digital solutions.`;
  const words = useMemo(() => fullText.split(" "), [fullText]);
  const totalWords = words.length;

  return (
    <section
      id="about"
      className="w-full bg-black py-20 sm:py-24 md:py-32 relative z-10 border-b border-white/10"
    >
      <div className="container mx-auto px-6 flex flex-col items-center text-center">
        {/* 1. Centered Shiny ✦ ABOUT ME Badge */}
        <div className="mb-8 sm:mb-10 flex items-center gap-2 text-[var(--highlight)] border border-white/10 px-4 py-1.5 rounded-full bg-[#111113] backdrop-blur-md shadow-sm">
          <span className="text-base sm:text-lg">✦</span>
          <div
            className="inline-block text-transparent bg-clip-text text-xs font-medium font-display uppercase tracking-[0.2em] animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
            style={{ backgroundSize: "200% 100%" }}
          >
            About Me
          </div>
        </div>

        {/* 2. Interactive Scroll Reveal / Blur Fade In & Fade Out Heading */}
        <div className="max-w-4xl leading-tight">
          <h2
            ref={headingRef}
            className="my-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground leading-[1.2] tracking-tight"
          >
            {words.map((word, i) => {
              const staggerStart = (i / totalWords) * 0.8;
              const staggerEnd = staggerStart + 0.2;
              const wordEntry = Math.min(
                1,
                Math.max(0, (entryProgress - staggerStart) / (staggerEnd - staggerStart))
              );

              const baseOpacity = 0.1 + 0.9 * wordEntry;
              const effectiveOpacity = baseOpacity * (0.1 + 0.9 * exitProgress);

              const entryBlur = (1 - wordEntry) * 6;
              const exitBlur = (1 - exitProgress) * 6;
              const effectiveBlur = Math.max(entryBlur, exitBlur);

              const isHighlight =
                word.toLowerCase().includes("high") ||
                word.toLowerCase().includes("quality") ||
                word.toLowerCase().includes("impactful") ||
                word.toLowerCase().includes("&");

              return (
                <span
                  key={i}
                  className={`inline-block word mr-2 sm:mr-3 transition-colors duration-150 ${
                    isHighlight && wordEntry > 0.5 && exitProgress > 0.5
                      ? "text-[var(--highlight)] drop-shadow-sm"
                      : "text-foreground"
                  }`}
                  style={{
                    opacity: effectiveOpacity,
                    filter: `blur(${effectiveBlur.toFixed(1)}px)`,
                    willChange: "opacity, filter",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </h2>

          {/* 3. Supporting Body Paragraph */}
          <p
            className="max-w-2xl mx-auto text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mt-6 transition-all duration-300"
            style={{
              opacity: Math.min(1, Math.max(0.12, entryProgress * exitProgress)),
              filter: `blur(${Math.max(0, (1 - entryProgress * exitProgress) * 4).toFixed(1)}px)`,
            }}
          >
            Informatics student at Telkom University and QA Automation Intern at PT XLSMART.
            Passionate about architecting end-to-end data pipelines, extracting actionable insights,
            and building mission-critical backend systems.
          </p>
        </div>
      </div>
    </section>
  );
}

export const ScrollRevealAbout = React.memo(ScrollRevealAboutComponent);
