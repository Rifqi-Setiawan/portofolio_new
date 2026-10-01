import { useState, useRef, useEffect, useCallback, useMemo } from "react";

export interface NavLinkItem {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

export function useGlidingPill(links: readonly NavLinkItem[], pathname: string) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear pending timeout on unmount to prevent state updates on unmounted component
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const activeIndex = useMemo(() => {
    return links.findIndex((link) => {
      if (link.href === "/") {
        return pathname === "/";
      }
      return pathname.startsWith(link.href);
    });
  }, [links, pathname]);

  const handleMouseEnter = useCallback((index: number) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setHoveredIndex(index);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setHoveredIndex(null);
    }, 120);
  }, []);

  const targetIndex = useMemo(() => {
    if (hoveredIndex !== null) return hoveredIndex;
    return activeIndex !== -1 ? activeIndex : null;
  }, [hoveredIndex, activeIndex]);

  return {
    activeIndex,
    hoveredIndex,
    targetIndex,
    handleMouseEnter,
    handleMouseLeave,
  };
}
