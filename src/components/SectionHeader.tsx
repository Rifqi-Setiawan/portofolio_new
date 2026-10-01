import React from "react";

interface SectionHeaderProps {
  badge: string;
  title: string | React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}

function SectionHeaderComponent({
  badge,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center mb-16 md:mb-20" : "mb-12"
      }`}
    >
      {/* Shiny Badge */}
      <div
        className={`flex items-center gap-2 text-[var(--highlight)] ${
          isCenter
            ? "border border-border px-4 py-1.5 rounded-full bg-secondary/50 backdrop-blur-md"
            : ""
        }`}
      >
        <span className="text-xl">✦</span>
        <div
          className="inline-block text-transparent bg-clip-text text-xs font-medium font-display uppercase tracking-[0.2em] animate-shine bg-[linear-gradient(120deg,rgba(21,128,61,1)_0%,rgba(21,128,61,1)_40%,rgba(181,255,109,1)_50%,rgba(21,128,61,1)_60%,rgba(21,128,61,1)_100%)] dark:bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
          style={{ backgroundSize: "200% 100%" }}
        >
          {badge}
        </div>
      </div>

      {/* Main Heading */}
      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium text-foreground tracking-tight leading-[1.05]">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="max-w-2xl text-muted-foreground text-base sm:text-lg lg:text-xl leading-relaxed mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export const SectionHeader = React.memo(SectionHeaderComponent);
