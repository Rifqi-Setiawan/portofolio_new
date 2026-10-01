"use client";

import React, { useEffect, useRef, useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function ScrollRevealAbout() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [entryProgress, setEntryProgress] = useState(0);
  const [exitProgress, setExitProgress] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const heading = headingRef.current;
      if (!heading) return;

      const rect = heading.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Bottom threshold calibration:
      // Active in the band between 96% and 68% of windowHeight (right near the bottom boundary of the window)
      // When scrolling down, words fade in close to the bottom edge.
      // When scrolling up, words fade out close to the bottom edge.
      // Matches reference blueprint img_c5fb23263f60.jpg.
      const entryStart = windowHeight * 0.96;
      const entryEnd = windowHeight * 0.68;

      let entry = (entryStart - rect.top) / (entryStart - entryEnd);
      entry = Math.min(1, Math.max(0, entry));

      // Exit trigger towards top: as heading scrolls off the top of the viewport
      let exit = 1;
      const exitStart = windowHeight * 0.20;
      if (rect.bottom < exitStart) {
        exit = Math.max(0, rect.bottom / exitStart);
      }

      setEntryProgress(entry);
      setExitProgress(exit);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fullText = `I'm ${PERSONAL_INFO.name}, dedicated to turning complex data into actionable insight and engineering ideas into scalable digital solutions.`;
  const words = fullText.split(" ");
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

        {/* 2. Interactive Scroll Reveal / Blur Fade In & Fade Out Heading from word 0 */}
        <div className="max-w-4xl leading-tight">
          <h2
            ref={headingRef}
            className="my-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground leading-[1.2] tracking-tight"
          >
            {words.map((word, i) => {
              // Sequential stagger window for each word starting strictly at word 0 ("I'm")
              const staggerStart = (i / totalWords) * 0.80;
              const staggerEnd = staggerStart + 0.20;
              const wordEntry = Math.min(
                1,
                Math.max(0, (entryProgress - staggerStart) / (staggerEnd - staggerStart))
              );

              // Progressive blur & opacity calculation during entry and exit
              const baseOpacity = 0.10 + 0.90 * wordEntry;
              const effectiveOpacity = baseOpacity * (0.10 + 0.90 * exitProgress);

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
                  className={`inline-block word mr-2 sm:mr-3 transition-all duration-100 ${
                    isHighlight && wordEntry > 0.5 && exitProgress > 0.5
                      ? "text-[var(--highlight)] drop-shadow-sm"
                      : "text-foreground"
                  }`}
                  style={{
                    opacity: effectiveOpacity,
                    filter: `blur(${effectiveBlur}px)`,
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
              filter: `blur(${Math.max(0, (1 - entryProgress * exitProgress) * 4)}px)`,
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
