import React from "react";
import { AWARDS } from "@/data/portfolioData";

function AwardsListComponent() {
  return (
    <div className="flex flex-col divide-y divide-border">
      {AWARDS.map((item) => (
        <div
          key={item.id}
          className="group flex flex-col md:flex-row md:items-center justify-between py-6 sm:py-8 hover:bg-secondary/30 transition-colors px-4 sm:px-6 rounded-2xl"
        >
          <div className="flex flex-col gap-2 mb-4 md:mb-0">
            <h3 className="text-lg sm:text-xl md:text-2xl font-display font-medium text-foreground group-hover:text-[var(--highlight)] transition-colors">
              {item.title}
            </h3>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground font-medium">
              <span className="text-foreground/90 font-semibold">{item.issuer}</span>
              <span>•</span>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider ${
                  item.type === "Award"
                    ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                    : "bg-[var(--highlight)]/15 text-[var(--highlight)] border border-[var(--highlight)]/30"
                }`}
              >
                {item.type}
              </span>
            </div>
          </div>

          <div className="text-sm sm:text-base font-display font-medium text-muted-foreground group-hover:text-foreground transition-colors shrink-0">
            {item.year}
          </div>
        </div>
      ))}
    </div>
  );
}

export const AwardsList = React.memo(AwardsListComponent);
