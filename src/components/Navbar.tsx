"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Briefcase, User, Mail } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: House },
  { href: "/project", label: "Project", icon: Briefcase },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Header */}
      <nav
        data-nosnippet="true"
        className="hidden md:flex w-full fixed top-9 left-0 right-0 z-40 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-md h-20 transition-all duration-300"
      >
        <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 h-full flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="font-display font-medium text-2xl tracking-wider text-foreground hover:text-[var(--highlight)] transition-colors"
            >
              <span className="hidden lg:inline">Rifqi Setiawan Portfolio.</span>
              <span className="inline lg:hidden">Rifqi.</span>
            </Link>
          </div>

          {/* Central Pill Nav */}
          <div className="flex-1 flex justify-center items-center">
            <nav
              className="relative flex items-center gap-1 p-1.5 rounded-full border transition-colors duration-300 backdrop-blur-md border-white/10 shadow-lg"
              style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
            >
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-5 py-2.5 text-sm font-medium rounded-full z-10 transition-all duration-300 flex items-center justify-center gap-2 select-none ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-full -z-10 shadow-sm transition-all"
                        style={{ backgroundColor: "var(--highlight)", opacity: 1 }}
                      />
                    )}
                    <link.icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Button (Theme Toggle removed per user instruction) */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link href="/contact">
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm h-10 py-2 bg-[var(--highlight)] text-black hover:opacity-90 transition-all font-bold rounded-full px-6 shadow-[0_0_15px_var(--highlight)] shadow-[var(--highlight)]/20 hover:scale-105 active:scale-95 cursor-pointer">
                Let's Talk
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Floating Bottom Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-4 left-6 right-6 z-50 bg-[#09090b]/90 backdrop-blur-xl border border-white/10 rounded-full py-2 px-4 shadow-2xl flex items-center justify-around"
      >
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 px-4 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? "text-black bg-[var(--highlight)] shadow-sm font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <link.icon className="w-4 h-4" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
