"use client";

import React, { useState } from "react";
import { FolderOpen, ArrowUpRight, X } from "lucide-react";

export function Banner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div
        data-nosnippet="true"
        className="w-full bg-gradient-to-r from-[var(--highlight)]/15 via-[var(--highlight)]/30 to-[var(--highlight)]/15 border-b border-[var(--highlight)]/30 text-foreground py-2 px-4 sm:px-10 text-xs sm:text-sm font-medium backdrop-blur-xl flex items-center justify-center relative shadow-sm"
      >
        <div className="flex items-center justify-center gap-2 text-center w-full max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--highlight)] shrink-0 font-display">
            <FolderOpen className="w-4 h-4 shrink-0" />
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
          onClick={() => setVisible(false)}
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          title="Tutup Peringatan"
          aria-label="Tutup Peringatan"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
