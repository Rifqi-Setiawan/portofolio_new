"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FolderOpen, ArrowUpRight, X, House, Briefcase, User, Mail, Sun } from "lucide-react";
import { useGlidingPill, NavLinkItem } from "@/hooks/useGlidingPill";

const NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/project", label: "Project", icon: Briefcase },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
];

function HeaderComponent() {
  const [showBanner, setShowBanner] = useState(true);
  const pathname = usePathname();

  const {
    activeIndex,
    targetIndex,
    handleMouseEnter,
    handleMouseLeave,
  } = useGlidingPill(NAV_LINKS, pathname);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 1. Top Announcement Banner */}
      {showBanner && (
        <div
          data-nosnippet="true"
          className="w-full bg-background/90 bg-gradient-to-r from-[var(--highlight)]/15 via-[var(--highlight)]/30 to-[var(--highlight)]/15 border-b border-[var(--highlight)]/30 text-foreground py-2 px-8 sm:px-10 text-xs sm:text-sm font-medium backdrop-blur-2xl flex items-center justify-center relative shadow-sm h-[41px]"
        >
          <div className="flex items-center justify-center gap-2 text-center w-full max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--highlight)] shrink-0 font-display">
              <FolderOpen className="w-4 h-4 shrink-0 text-[var(--highlight)]" />
              <span>PORTOFOLIO TERBARU</span>
            </span>

            <span className="hidden md:inline text-muted-foreground font-medium">
              • Dokumen portofolio terbaru dapat diakses via Google Drive
            </span>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://drive.google.com"
              className="inline-flex items-center gap-1 font-medium px-3 py-1 rounded-full bg-[var(--highlight)] text-black hover:opacity-90 transition-all shrink-0 text-xs shadow-sm group cursor-pointer ml-1"
            >
              <span>Buka Drive</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <button
            onClick={() => setShowBanner(false)}
            aria-label="Tutup Peringatan"
            title="Tutup Peringatan"
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-black/10 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. Main Desktop Navbar */}
      <nav
        data-nosnippet="true"
        className="hidden md:flex w-full border-b border-white/10 bg-black/85 backdrop-blur-2xl h-20 transition-all duration-300"
      >
        <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 h-full flex items-center justify-between gap-4">
          {/* Brand Logo on Left */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              prefetch={true}
              className="flex items-center gap-3 font-display font-medium text-2xl tracking-wider text-foreground hover:text-[var(--highlight)] transition-colors group"
            >
              <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/logo.png"
                  alt="Rifqi Setiawan Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                  decoding="async"
                />
              </div>
              <span className="hidden lg:inline">Rifqi Setiawan Portfolio.</span>
              <span className="inline lg:hidden">Rifqi.</span>
            </Link>
          </div>

          {/* Center Segmented Floating Pill Dock */}
          <div className="flex-1 flex justify-center items-center">
            <nav
              onMouseLeave={handleMouseLeave}
              onPointerLeave={handleMouseLeave}
              className="relative flex items-center gap-1 p-1.5 rounded-full border border-white/10 shadow-lg backdrop-blur-md transition-colors duration-300 bg-black/50"
            >
              {NAV_LINKS.map((link, i) => {
                const isTarget = i === targetIndex;
                const IconComponent = link.icon;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onMouseEnter={() => handleMouseEnter(i)}
                    onPointerEnter={() => handleMouseEnter(i)}
                    className="relative px-5 py-2.5 text-sm font-medium rounded-full z-10 transition-colors duration-200 flex items-center justify-center gap-2 select-none"
                    style={{
                      color: isTarget ? "rgb(0, 0, 0)" : "rgb(255, 255, 255)",
                    }}
                  >
                    {isTarget && (
                      <motion.div
                        layoutId="pill-nav-background"
                        className="absolute inset-0 rounded-full -z-10 shadow-md bg-[var(--highlight)]"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                          mass: 0.8,
                        }}
                      />
                    )}
                    {IconComponent && (
                      <IconComponent
                        className="w-4 h-4 transition-transform duration-200"
                        style={{ strokeWidth: isTarget ? 2.5 : 2 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action: Theme Toggle & Let's Talk CTA */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <button
              aria-label="Toggle theme"
              className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 w-10 text-muted-foreground hover:text-[var(--highlight)] hover:bg-secondary/20 rounded-full cursor-pointer"
            >
              <Sun className="w-5 h-5" />
            </button>
            <div className="h-6 w-[1px] bg-border/50 mx-1" />
            <Link href="/contact" prefetch={true}>
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-primary/90 h-10 py-2 bg-[var(--highlight)] text-black hover:opacity-90 transition-all font-bold rounded-full px-6 shadow-[0_0_15px_var(--highlight)] shadow-[var(--highlight)]/20 cursor-pointer">
                Let's Talk
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* 3. Mobile Header Bar */}
      <header
        data-nosnippet="true"
        className="md:hidden w-full bg-black/50 backdrop-blur-md border-b border-border/40 px-4 h-14 flex items-center justify-between transition-all duration-300"
      >
        <Link
          href="/"
          prefetch={true}
          className="flex items-center gap-2.5 font-display font-medium text-xl tracking-wider text-foreground"
        >
          <img
            src="/logo.png"
            alt="Logo"
            width={28}
            height={28}
            className="w-7 h-7 object-contain"
            decoding="async"
          />
          <span>Rifqi</span>
        </Link>
        <Link href="/contact" prefetch={true}>
          <button className="px-3.5 py-1.5 rounded-full bg-[var(--highlight)] text-black text-xs font-bold shadow-sm">
            Let's Talk
          </button>
        </Link>
      </header>

      {/* 4. Mobile Bottom Floating Pill Navigation */}
      <nav
        data-nosnippet="true"
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-t border-border/40 pb-safe shadow-[0_-5px_20px_rgba(0,0,0,0.1)]"
      >
        <div className="flex justify-around items-center h-16 px-2">
          {NAV_LINKS.map((link, i) => {
            const isActive = i === activeIndex;
            const IconComponent = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${
                  isActive ? "text-[var(--highlight)] font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div
                  className={`p-1 rounded-xl transition-all duration-200 ${
                    isActive ? "bg-[var(--highlight)]/10" : "bg-transparent"
                  }`}
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                </div>
                <span className="text-[10px] font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export const Header = React.memo(HeaderComponent);
