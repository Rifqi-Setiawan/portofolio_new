"use client";

import React, { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface ProfileCardProps {
  avatarSrc?: string;
  name?: string;
  handle?: string;
  role?: string;
  status?: string;
}

function ProfileCardComponent({
  avatarSrc = "/avatar.webp",
  name = PERSONAL_INFO.name,
  handle = PERSONAL_INFO.handle,
  role = "Informatics Engineering",
  status = PERSONAL_INFO.status || "Online",
}: ProfileCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({
    x: 50,
    y: 50,
    rotateX: 0,
    rotateY: 0,
    isHovered: false,
    isClicked: false,
  });

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Calculate 3D tilt: max ~14 degrees
    const rotateY = ((x - 50) / 50) * 14;
    const rotateX = ((50 - y) / 50) * 14;

    setCoords({
      x,
      y,
      rotateX,
      rotateY,
      isHovered: true,
      isClicked: false,
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setCoords((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      x: 50,
      y: 50,
      isHovered: false,
      isClicked: false,
    }));
  }, []);

  const handlePointerDown = useCallback(() => {
    setCoords((prev) => ({ ...prev, isClicked: true }));
  }, []);

  const handlePointerUp = useCallback(() => {
    setCoords((prev) => ({ ...prev, isClicked: false }));
  }, []);

  return (
    <div
      className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] mx-auto select-none"
      style={{ perspective: "800px" }}
    >
      {/* 1. Behind Ambient Radial Glow */}
      <div
        className="absolute inset-0 rounded-[2.5rem] pointer-events-none transition-opacity duration-500 -z-10"
        style={{
          background: `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(181, 255, 109, 0.45) 0%, rgba(113, 196, 255, 0.25) 40%, transparent 70%)`,
          filter: "blur(60px)",
          opacity: coords.isHovered ? 0.9 : 0.4,
        }}
      />

      {/* 2. Interactive Tilt Card Shell */}
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative aspect-[0.718/1] w-full rounded-[2.2rem] overflow-hidden cursor-pointer shadow-2xl transition-transform ease-out"
        style={{
          transform: coords.isHovered
            ? `rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) scale(${
                coords.isClicked ? 0.97 : 1.02
              })`
            : "rotateX(0deg) rotateY(0deg) scale(1)",
          transitionDuration: coords.isHovered && !coords.isClicked ? "100ms" : "600ms",
          transformStyle: "preserve-3d",
          boxShadow: coords.isHovered
            ? `${(coords.x - 50) * -0.4}px ${(coords.y - 50) * -0.4}px 40px -10px rgba(0, 0, 0, 0.8), 0 0 20px rgba(181, 255, 109, 0.2)`
            : "0 20px 40px -15px rgba(0, 0, 0, 0.9)",
          backgroundColor: "rgba(10, 10, 12, 0.96)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
        }}
      >
        {/* Holographic Gradient Inner Tint */}
        <div
          className="absolute inset-0 pointer-events-none -z-10"
          style={{
            backgroundImage:
              "linear-gradient(145deg, rgba(96, 73, 110, 0.35) 0%, rgba(113, 196, 255, 0.2) 100%)",
          }}
        />

        {/* Dynamic Holographic Shine Layer */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(farthest-corner circle at ${coords.x}% ${coords.y}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.1) 25%, transparent 65%)`,
            mixBlendMode: "color-dodge",
            opacity: coords.isHovered ? 0.85 : 0.2,
          }}
        />

        {/* Dynamic Glare Reflection Layer */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            background: `linear-gradient(${
              coords.x * 2.5
            }deg, rgba(255,255,255,0.18) 0%, transparent 60%)`,
            mixBlendMode: "overlay",
            opacity: coords.isHovered ? 0.7 : 0.1,
          }}
        />

        {/* Avatar Image Layer */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={avatarSrc}
            alt={`${name} avatar`}
            fill
            priority
            sizes="(max-width: 768px) 280px, 380px"
            className="object-cover object-top transition-transform duration-700"
            decoding="async"
            style={{
              transform: coords.isHovered ? "scale(1.04)" : "scale(1)",
            }}
          />
          {/* Subtle gradient vignette at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </div>

        {/* Bottom Floating Card Badge (User Info, Status & Contact Me) */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/10 shadow-lg">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Mini Avatar with Green Beacon */}
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 shrink-0 bg-zinc-800">
              <Image
                src={avatarSrc}
                alt={`${name} mini avatar`}
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Handle & Online Status */}
            <div className="text-left leading-tight truncate">
              <div className="text-xs font-semibold text-white truncate">{handle}</div>
              <div className="text-[10px] text-[var(--highlight)] flex items-center gap-1 font-medium mt-0.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--highlight)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--highlight)]" />
                </span>
                <span>{status}</span>
              </div>
            </div>
          </div>

          {/* Contact Me CTA inside the card (White background with black text) */}
          <Link href="/contact" className="shrink-0">
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-xl bg-white text-black hover:bg-[var(--highlight)] hover:text-black font-bold text-xs transition-all hover:scale-105 active:scale-95 shadow-md shadow-white/10 cursor-pointer"
            >
              Contact Me
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export const ProfileCard = React.memo(ProfileCardComponent);
