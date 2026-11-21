"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { SectionHeader } from "@/components/SectionHeader";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Send, Mail, CheckCircle2, MessageSquare, ArrowUpRight } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);

    // Open WhatsApp directly with prefilled message
    const text = `Halo Mas Rifqi, perkenalkan saya ${formData.name} (${formData.email}).\n\nProject / Keperluan:\n${formData.message}`;
    const waUrl = `https://wa.me/6282178830078?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");
  };

  return (
    <div className="container mx-auto px-6 pt-36 sm:pt-40 pb-16 flex flex-col gap-24">
      {/* Top Header & Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Form */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <SectionHeader
            badge="Get in Touch"
            title="Let’s build useful software."
            subtitle="Open to software engineering and AI engineering opportunities. Let’s talk about what your team is building."
          />

          {submitted ? (
            <div className="rounded-3xl border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 p-8 sm:p-12 text-center flex flex-col items-center gap-4 animate-in fade-in duration-500">
              <CheckCircle2 className="w-12 h-12 text-[var(--highlight)]" />
              <h3 className="text-2xl font-display font-medium text-foreground">
                Pesan Siap Terkirim!
              </h3>
              <p className="text-muted-foreground text-sm max-w-md">
                Pesan Anda telah disiapkan untuk WhatsApp resmi Mas Rifqi. Jika jendela chat belum terbuka otomatis, silakan klik tombol di bawah ini:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-3">
                <a
                  href={`https://wa.me/6282178830078?text=${encodeURIComponent(
                    `Halo Mas Rifqi, perkenalkan saya ${formData.name} (${formData.email}).\n\nProject / Keperluan:\n${formData.message}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--highlight)] text-black font-semibold text-sm hover:opacity-90 shadow-md transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Buka Chat WhatsApp</span>
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-border bg-background text-sm font-medium hover:bg-secondary transition-colors cursor-pointer"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="contact-input w-full px-5 py-4 rounded-2xl border border-zinc-200 bg-white text-black font-medium placeholder:text-zinc-500 outline-none focus:border-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)]/30 transition-all shadow-sm"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="contact-input w-full px-5 py-4 rounded-2xl border border-zinc-200 bg-white text-black font-medium placeholder:text-zinc-500 outline-none focus:border-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)]/30 transition-all shadow-sm"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me about your project, timeline, and goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="contact-input w-full px-5 py-4 rounded-2xl border border-zinc-200 bg-white text-black font-medium placeholder:text-zinc-500 outline-none focus:border-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)]/30 transition-all shadow-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[var(--highlight)] text-black font-semibold text-base shadow-[0_0_20px_-5px_var(--highlight)] hover:shadow-[0_0_35px_-5px_var(--highlight)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 self-start cursor-pointer"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Direct Info Card */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="rounded-[2.5rem] border border-border bg-secondary/30 p-8 sm:p-12 flex flex-col gap-6 shadow-xl relative overflow-hidden">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--highlight)]/30 bg-[var(--highlight)]/10 px-4 py-1.5 text-xs text-[var(--highlight)] self-start font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--highlight)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--highlight)]" />
              </span>
              <span>Open to Work</span>
            </div>

            <div>
              <h2 className="text-3xl font-display font-medium text-foreground">
                {PERSONAL_INFO.name}
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mt-3">
                If your team is building backend services, web products, or AI-powered applications,
                I’d love to talk. I’m open to engineering opportunities and project collaborations.
              </p>
            </div>

            <div className="pt-4 border-t border-border/80 flex flex-col gap-3">
              <a
                href={PERSONAL_INFO.email ? `mailto:${PERSONAL_INFO.email}` : "#"}
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-display font-medium text-foreground hover:text-[var(--highlight)] transition-colors"
              >
                <Mail className="w-5 h-5 text-[var(--highlight)]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <a
                href="https://wa.me/6282178830078"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-display font-medium text-foreground hover:text-[var(--highlight)] transition-colors"
              >
                <MessageSquare className="w-5 h-5 text-[var(--highlight)]" />
                <span>+62 821-7883-0078 (WhatsApp)</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="pt-16 border-t border-border">
        <SectionHeader
          badge="FAQs"
          title="Common Questions"
          subtitle="Everything you need to know about starting a project, timelines, and collaboration."
        />

        <div className="max-w-4xl mt-8">
          <FaqAccordion />
        </div>
      </div>
    </div>
  );
}
