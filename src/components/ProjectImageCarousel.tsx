"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, FolderOpen, Layers } from "lucide-react";

interface ProjectImageCarouselProps {
  images?: string[];
  fallbackImage?: string;
  title: string;
  accentBg?: string;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 350, damping: 32 },
      opacity: { duration: 0.25 },
      scale: { duration: 0.25 },
    },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: "spring", stiffness: 350, damping: 32 },
      opacity: { duration: 0.2 },
    },
  }),
};

export function ProjectImageCarousel({
  images,
  fallbackImage,
  title,
  accentBg = "rgb(245, 248, 253)",
}: ProjectImageCarouselProps) {
  // Normalize images list
  const activeImages: string[] = React.useMemo(() => {
    if (images && images.length > 0) return images;
    if (fallbackImage) return [fallbackImage];
    return [];
  }, [images, fallbackImage]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const hasMultiple = activeImages.length > 1;

  const paginate = useCallback(
    (newDirection: number) => {
      if (!hasMultiple) return;
      setDirection(newDirection);
      setCurrentIndex((prev) => (prev + newDirection + activeImages.length) % activeImages.length);
    },
    [hasMultiple, activeImages.length]
  );

  const goToIndex = useCallback(
    (idx: number) => {
      if (idx === currentIndex) return;
      setDirection(idx > currentIndex ? 1 : -1);
      setCurrentIndex(idx);
    },
    [currentIndex]
  );

  // Keyboard navigation (ArrowLeft & ArrowRight)
  useEffect(() => {
    if (!hasMultiple) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        paginate(-1);
      } else if (e.key === "ArrowRight") {
        paginate(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasMultiple, paginate]);

  // If no images at all, display aesthetic placeholder frame
  if (activeImages.length === 0) {
    return (
      <div
        className="relative aspect-[16/10] sm:aspect-[16/10] w-full rounded-[2.5rem] overflow-hidden shadow-lg flex items-center justify-center p-8 md:p-14 border border-border/40"
        style={{ backgroundColor: accentBg }}
      >
        <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-black/20 bg-background/80 dark:bg-zinc-900/90 border border-border/60 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-[var(--highlight)] mb-4 border border-border shadow-inner">
            <FolderOpen className="w-8 h-8" />
          </div>
          <span className="font-display font-medium text-xl sm:text-2xl text-foreground tracking-wide">
            {title}
          </span>
          <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">
            Project Showcase &amp; Architecture Preview
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Main Hero Visual Card Frame */}
      <div
        className="relative aspect-[16/11] sm:aspect-[16/10] w-full rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex items-center justify-center p-6 sm:p-8 md:p-12 group border border-border/40 select-none"
        style={{ backgroundColor: accentBg }}
      >
        {/* Floating Counter Badge in Top-Right */}
        {hasMultiple && (
          <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-[11px] sm:text-xs font-mono font-bold tracking-widest text-white/90 shadow-lg">
            <Layers className="w-3.5 h-3.5 text-[var(--highlight)]" />
            <span>
              {String(currentIndex + 1).padStart(2, "0")} / {String(activeImages.length).padStart(2, "0")}
            </span>
          </div>
        )}

        {/* Previous Button */}
        {hasMultiple && (
          <button
            onClick={() => paginate(-1)}
            aria-label="Previous Project Screenshot"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-[var(--highlight)] text-white hover:text-black border border-white/15 backdrop-blur-md flex items-center justify-center transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Next Button */}
        {hasMultiple && (
          <button
            onClick={() => paginate(1)}
            aria-label="Next Project Screenshot"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-[var(--highlight)] text-white hover:text-black border border-white/15 backdrop-blur-md flex items-center justify-center transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Inner Image Canvas with Animated Transitions */}
        <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-black/25 border border-border/60">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full relative"
              drag={hasMultiple ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -8000 || offset.x < -60) {
                  paginate(1);
                } else if (swipe > 8000 || offset.x > 60) {
                  paginate(-1);
                }
              }}
            >
              <Image
                src={activeImages[currentIndex]}
                alt={`${title} mockup preview ${currentIndex + 1}`}
                fill
                priority={currentIndex === 0}
                sizes="(max-width: 1200px) 100vw, 896px"
                className="object-cover object-center pointer-events-none"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Centered Pagination Indicator Pills */}
        {hasMultiple && (
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md">
            {activeImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full focus:outline-none ${
                  idx === currentIndex
                    ? "w-7 sm:w-8 h-2 bg-[var(--highlight)] shadow-[0_0_8px_rgba(181,255,109,0.6)]"
                    : "w-2 h-2 bg-white/40 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Mini Thumbnail Preview Strip (Visible when multiple images exist) */}
      {hasMultiple && (
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 pt-1 overflow-x-auto py-2 no-scrollbar">
          {activeImages.map((imgSrc, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={idx}
                onClick={() => goToIndex(idx)}
                aria-label={`View thumbnail ${idx + 1}`}
                className={`group relative w-16 h-11 sm:w-20 sm:h-14 md:w-24 md:h-16 rounded-xl overflow-hidden shrink-0 transition-all duration-300 border-2 focus:outline-none ${
                  isSelected
                    ? "border-[var(--highlight)] scale-105 shadow-[0_0_12px_rgba(181,255,109,0.35)] opacity-100 ring-2 ring-[var(--highlight)]/30"
                    : "border-border/60 opacity-50 hover:opacity-90 hover:scale-100 scale-95"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="96px"
                  className="object-cover object-center"
                />
                {isSelected && (
                  <div className="absolute inset-0 bg-[var(--highlight)]/10 pointer-events-none" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
