"use client";

import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";

function ExperienceTimelineComponent() {
  return (
    <div className="max-w-3xl mx-auto relative">
      {/* Continuous Subtle Gradient Spine Rail */}
      <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-border to-transparent" />

      <div className="space-y-16">
        {EXPERIENCES.map((item) => (
          <div key={item.id} className="relative pl-16 group">
            {/* Timeline Node Bullet on the Left Spine */}
            <div className="absolute left-0 top-0 w-[48px] h-[48px] flex items-center justify-center z-10">
              <div className="w-4 h-4 rounded-full bg-background border-2 border-zinc-300 dark:border-zinc-700 group-hover:border-[var(--highlight)] group-hover:scale-125 transition-all duration-300 shadow-sm relative">
                <div className="absolute inset-0 rounded-full bg-[var(--highlight)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

            {/* Experience Card */}
            <div className="flex flex-col gap-4 p-6 rounded-3xl border border-transparent hover:border-border hover:bg-secondary/50 transition-all duration-300 hover:shadow-lg relative -mt-2">
              {/* Header Row: Title, Company with Logo, and Period Pill */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl md:text-3xl font-display font-medium text-foreground group-hover:text-[var(--highlight)] transition-colors">
                    {item.role}
                  </h3>
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center overflow-hidden shrink-0 shadow-md border border-white/20 group-hover:scale-105 transition-transform duration-300">
                      {item.logo ? (
                        <img
                          alt={item.company}
                          src={item.logo}
                          className="w-full h-full object-contain"
                          loading="lazy"
                          decoding="async"
                          width={48}
                          height={48}
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary rounded flex items-center justify-center text-xs font-bold text-muted-foreground">
                          {item.company.charAt(0)}
                        </div>
                      )}
                    </div>
                    <span className="text-lg text-foreground/90 font-medium">
                      {item.company}
                    </span>
                  </div>
                </div>

                {/* Styled Neon Pill Date on the Right */}
                <span className="text-xs font-mono text-[var(--highlight)] bg-[var(--highlight)]/10 px-3 py-1.5 rounded-full border border-[var(--highlight)]/20 whitespace-nowrap self-start">
                  {item.period}
                </span>
              </div>

              {/* Responsibilities / Narrative Description */}
              {item.description && (
                <div className="relative pl-4 border-l-2 border-border group-hover:border-[var(--highlight)]/30 transition-colors mt-2">
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base whitespace-pre-line">
                    {item.description}
                    {item.responsibilities && item.responsibilities.length > 0 && (
                      <>
                        {"\n\nKey Responsibilities:\n"}
                        {item.responsibilities.map((resp, i) => `${i + 1}. ${resp}`).join("\n")}
                      </>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const ExperienceTimeline = React.memo(ExperienceTimelineComponent);
