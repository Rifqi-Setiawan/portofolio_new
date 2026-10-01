"use client";

import React, { useEffect, useRef, useState } from "react";
import { TECH_STACK } from "@/data/portfolioData";

export function TechMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const offsetRef = useRef(0);
  const speedRef = useRef(40); // 40px/s default velocity
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId: number;

    const animate = (time: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }
      const dt = Math.max(0, time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      // Smooth inertia deceleration with 0.3s decay/delay when hovered
      const targetSpeed = isHovered ? 0 : 42;
      const dampeningFactor = 1 - Math.exp(-dt / 0.3);
      speedRef.current += (targetSpeed - speedRef.current) * dampeningFactor;

      offsetRef.current += speedRef.current * dt;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current = offsetRef.current % halfWidth;
          track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered]);

  const marqueeItems = [
    ...TECH_STACK,
    ...TECH_STACK,
  ];

  return (
    <section
      aria-label="Technology Stack"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden py-3.5 sm:py-4 border-t border-b border-white/10 bg-black z-20 select-none cursor-default"
    >
      {/* Edge gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-r from-black to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-l from-black to-transparent" />

      {/* Infinite scrolling row with inertia hover */}
      <div
        ref={trackRef}
        className="flex w-max gap-5 sm:gap-6 items-center will-change-transform"
      >
        {marqueeItems.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-black text-foreground font-medium text-xs sm:text-sm hover:border-[var(--highlight)]/60 hover:bg-zinc-950 transition-colors duration-300 select-none shrink-0 shadow-sm"
          >
            {/* Official Real Tech Stack Icon */}
            <img
              src={tech.icon}
              alt={`${tech.name} icon`}
              className="w-5 h-5 object-contain shrink-0"
              loading="lazy"
            />
            <span className="font-sans text-xs sm:text-sm font-medium text-zinc-200">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
