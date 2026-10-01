"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/portfolioData";
import { Plus, Minus } from "lucide-react";

function FaqAccordionComponent() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col divide-y divide-border border-y border-border">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="py-6 sm:py-8 group">
            <button
              onClick={() => toggle(faq.id)}
              className="w-full flex items-center justify-between text-left gap-4 transition-colors"
            >
              <div className="flex items-center gap-6">
                <span className="font-display text-sm md:text-base font-semibold text-[var(--highlight)]">
                  {faq.number}
                </span>
                <span className="text-xl sm:text-2xl font-display font-medium text-foreground group-hover:text-[var(--highlight)] transition-colors">
                  {faq.question}
                </span>
              </div>
              <div className="p-2 rounded-full border border-border text-foreground transition-transform duration-300">
                {isOpen ? (
                  <Minus className="w-4 h-4 text-[var(--highlight)]" />
                ) : (
                  <Plus className="w-4 h-4 group-hover:text-[var(--highlight)]" />
                )}
              </div>
            </button>

            {isOpen && (
              <div className="mt-4 pl-12 pr-4 text-muted-foreground text-base sm:text-lg leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export const FaqAccordion = React.memo(FaqAccordionComponent);
