import { useState, useEffect, useRef } from "react";

interface ScrollProgressOptions {
  entryStartRatio?: number; // default 0.96 (near bottom edge)
  entryEndRatio?: number;   // default 0.68
  exitStartRatio?: number;  // default 0.20 (near top edge)
}

interface ScrollProgressResult {
  entryProgress: number;
  exitProgress: number;
}

export function useScrollProgress(
  targetRef: React.RefObject<HTMLElement>,
  options: ScrollProgressOptions = {}
): ScrollProgressResult {
  const {
    entryStartRatio = 0.96,
    entryEndRatio = 0.68,
    exitStartRatio = 0.20,
  } = options;

  const [progress, setProgress] = useState<ScrollProgressResult>({
    entryProgress: 0,
    exitProgress: 1,
  });

  const isNearViewportRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const element = targetRef.current;
    if (!element) return;

    const computeProgress = () => {
      rafIdRef.current = null;
      if (!targetRef.current) return;

      const rect = targetRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight || 800;

      const entryStart = windowHeight * entryStartRatio;
      const entryEnd = windowHeight * entryEndRatio;

      let entry = (entryStart - rect.top) / (entryStart - entryEnd);
      entry = Math.min(1, Math.max(0, entry));

      let exit = 1;
      const exitStart = windowHeight * exitStartRatio;
      if (rect.bottom < exitStart) {
        exit = Math.max(0, rect.bottom / exitStart);
      }

      setProgress((prev) => {
        // Only trigger state update if delta is significant (> 0.005)
        if (
          Math.abs(prev.entryProgress - entry) < 0.005 &&
          Math.abs(prev.exitProgress - exit) < 0.005
        ) {
          return prev;
        }
        return { entryProgress: entry, exitProgress: exit };
      });
    };

    const handleScroll = () => {
      if (!isNearViewportRef.current) return;
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(computeProgress);
      }
    };

    // IntersectionObserver to only observe scroll when near viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        isNearViewportRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          handleScroll();
        }
      },
      { rootMargin: "300px 0px 300px 0px" }
    );

    observer.observe(element);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // Initial calculation
    computeProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [targetRef, entryStartRatio, entryEndRatio, exitStartRatio]);

  return progress;
}
