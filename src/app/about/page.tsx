"use client";

import React from "react";
import Link from "next/link";
import { PERSONAL_INFO, WORK_PROCESS } from "@/data/portfolioData";
import { ProfileCard } from "@/components/ProfileCard";
import { TechMarquee } from "@/components/TechMarquee";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { AwardsList } from "@/components/AwardsList";
import { ArrowUpRight, GraduationCap, Linkedin, Sparkles, Calendar, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Section: 3D Holographic Tilt Card (Left) & About Me Intro (Right) */}
      <section className="container mx-auto px-6 pt-36 sm:pt-40 md:pt-44 pb-12 md:pb-20">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-24">
          {/* Left Column: Interactive 3D Holographic Profile Card */}
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
            <ProfileCard
              avatarSrc="/avatar.webp"
              name={PERSONAL_INFO.name}
              handle={PERSONAL_INFO.handle}
              role="Data & Software Engineer"
              status={PERSONAL_INFO.status}
            />
          </div>

          {/* Right Column: About Me Typography & Bio */}
          <div className="w-full lg:w-2/3 text-center lg:text-left space-y-6 md:space-y-8">
            <div className="space-y-4">
              {/* Eyebrow Badge */}
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                <span className="text-[var(--highlight)] text-xl animate-pulse">✦</span>
                <div
                  className="inline-block text-transparent bg-clip-text text-xs font-medium tracking-[0.2em] font-display uppercase animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
                  style={{ backgroundSize: "200% 100%" }}
                >
                  ABOUT ME
                </div>
              </div>

              {/* Display H1 */}
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.1] tracking-tight text-foreground">
                Turning Data into Insight &amp; Ideas into{" "}
                <br className="hidden md:block" />
                <span className="text-[var(--highlight)]">Scalable Digital Solutions</span>.
              </h1>
            </div>

            <p className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
              Data Engineer &amp; Software Engineer dedicated to transforming complex data into strategic insight
              and engineering ideas into high-performance digital products. Experienced in building Medallion lakehouse pipelines,
              RESTful microservices, and AI-driven automation using Python, SQL, DuckDB, FastAPI, and PostgreSQL.
            </p>

            {/* Connect LinkedIn CTA */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/rifqistwn/"
              >
                <button
                  type="button"
                  className="inline-flex items-center justify-center whitespace-nowrap py-2 h-10 md:h-12 px-6 md:px-8 rounded-full bg-foreground text-background hover:bg-[var(--highlight)] hover:text-black transition-all font-bold text-sm md:text-base shadow-lg hover:shadow-[var(--highlight)]/20 cursor-pointer"
                >
                  <Linkedin className="mr-2 h-4 w-4 text-[#0077b5]" />
                  Connect LinkedIn
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Technology Stack Marquee */}
      <div className="w-full bg-background overflow-hidden relative z-20 border-y border-border py-6 md:py-10 mb-12 md:mb-16">
        <TechMarquee />
      </div>

      {/* 3. Work History (Experience Timeline) */}
      <section className="container mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-[var(--highlight)] mb-4">
            <span className="text-lg">✦</span>
            <div
              className="inline-block text-transparent bg-clip-text text-xs font-medium tracking-[0.2em] font-display uppercase animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
              style={{ backgroundSize: "200% 100%" }}
            >
              WORK HISTORY
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">
            My <span className="text-[var(--highlight)]">Experience</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl">
            Professional journey and key roles in the tech industry.
          </p>
        </div>

        <ExperienceTimeline />
      </section>

      {/* 4. Academic Background (Education & Learning - 1:1 Parity with syfrsam.space) */}
      <section id="education" className="container mx-auto px-6 py-20 md:py-28 border-t border-border/50 bg-secondary/5 relative overflow-hidden scroll-mt-28">
        {/* Ambient Halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--highlight)]/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col items-center text-center mb-16 relative z-10">
          <div className="flex items-center gap-2 text-[var(--highlight)] mb-4">
            <span className="text-lg">✦</span>
            <div
              className="inline-block text-transparent bg-clip-text text-xs font-medium tracking-[0.2em] font-display uppercase animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
              style={{ backgroundSize: "200% 100%" }}
            >
              ACADEMIC BACKGROUND
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">
            Education &amp; Learning
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl">
            My foundational knowledge and academic achievements that shaped my professional journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto relative z-10">
          <div className="group relative">
            {/* Ambient hover glow gradient */}
            <div className="absolute -inset-px bg-gradient-to-r from-[var(--highlight)]/30 to-purple-500/30 rounded-[2rem] opacity-0 group-hover:opacity-100 transition duration-500 blur-md pointer-events-none" />

            {/* Elevated backdrop blur card container */}
            <div className="relative rounded-[2rem] border border-white/20 dark:border-white/10 bg-white/60 dark:bg-black/40 backdrop-blur-xl hover:bg-white/80 dark:hover:bg-black/60 transition-all duration-300 p-6 md:p-8 shadow-xl">
              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                {/* Logo squircle container */}
                <div className="shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 p-3 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                    <img
                      alt="Telkom University"
                      src="/icons/exp/telkom_university.png"
                      className="w-full h-full object-contain"
                      loading="lazy"
                      decoding="async"
                      width={80}
                      height={80}
                    />
                  </div>
                </div>

                {/* Content body */}
                <div className="flex-1 min-w-0 flex flex-col justify-center w-full">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-3 text-center md:text-left">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-medium text-foreground group-hover:text-[var(--highlight)] transition-colors duration-300">
                        Telkom University
                      </h3>
                      <p className="text-base md:text-lg text-foreground/80 font-medium mt-1">
                        Bachelor of Informatics Engineering
                      </p>
                    </div>

                    {/* Right-aligned badges: Date and GPA */}
                    <div className="flex flex-wrap items-center gap-2 justify-center md:justify-end shrink-0">
                      {/* Date pill */}
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-secondary/50 text-muted-foreground border border-border/50">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        Sep 2023 - Expected Grad 2027
                      </span>

                      {/* GPA badge */}
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--highlight)]/10 text-[var(--highlight)] border border-[var(--highlight)]/20 shadow-sm">
                        <Award className="w-3.5 h-3.5" />
                        GPA: 3.80 / 4.00
                      </span>
                    </div>
                  </div>

                  {/* Visible Horizontal Divider Line & Clean Bullet Points with Hanging Indent */}
                  <div className="w-full h-px bg-white/20 my-4" />
                  <ul className="text-sm md:text-base text-muted-foreground leading-relaxed space-y-2.5 list-disc list-outside pl-4 marker:text-zinc-500">
                    <li>
                      Awarded 1st Place Winner — Innovillage 2025 (Social Tech Innovation) with project WellMom (Maternal Healthcare Tele-Monitoring).
                    </li>
                    <li>
                      Awarded 1st Place Winner — ADIKARA Innovation Division 2025 national competition.
                    </li>
                    <li>
                      Awarded 1st Place Winner — Digiwar #1 Computer Vision Competition 2025 with project SmokeGuard (Real-Time Safety Detection).
                    </li>
                    <li>
                      Active Research Coordinator at Mobile Innovation Laboratory and QA Automation Engineer Intern at PT XLSMART Telecom Sejahtera Tbk.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Process (How I Work) */}
      <section className="py-16 md:py-24 bg-secondary/5 border-y border-border overflow-hidden relative">
        <div className="flex flex-col items-center text-center mb-16 relative z-10 px-6">
          <div className="flex items-center gap-2 text-[var(--highlight)] mb-4">
            <span className="text-lg">✦</span>
            <div
              className="inline-block text-transparent bg-clip-text text-xs font-medium tracking-[0.2em] font-display uppercase animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
              style={{ backgroundSize: "200% 100%" }}
            >
              PROCESS
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">
            How I Work
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl">
            A structured workflow to transform complex challenges into intuitive, high-impact digital
            products.
          </p>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {WORK_PROCESS.map((p) => (
              <div
                key={p.step}
                className="rounded-3xl border border-border bg-secondary/20 hover:bg-secondary/40 p-8 flex flex-col justify-between hover:border-[var(--highlight)]/50 transition-all duration-300 group shadow-md"
              >
                <div>
                  <span className="font-display text-2xl font-semibold text-[var(--highlight)]">
                    {p.step}
                  </span>
                  <h3 className="text-xl font-display font-medium text-foreground mt-4 mb-2 group-hover:text-[var(--highlight)] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Awards & Certifications */}
      <section className="container mx-auto px-6 py-16 md:py-24 border-b border-border">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-[var(--highlight)] mb-4">
            <span className="text-lg">✦</span>
            <div
              className="inline-block text-transparent bg-clip-text text-xs font-medium tracking-[0.2em] font-display uppercase animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
              style={{ backgroundSize: "200% 100%" }}
            >
              RECOGNITION
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-4">
            Awards &amp; Certifications
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl">
            Verified accomplishments, academic honours, and industry-standard accreditations.
          </p>
        </div>

        <AwardsList />
      </section>

      {/* 7. What I Do Statement Section */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="space-y-6 md:space-y-8 lg:w-1/2 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-2 text-[var(--highlight)]">
              <span className="text-lg">✦</span>
              <div
                className="inline-block text-transparent bg-clip-text text-xs font-medium tracking-[0.2em] font-display uppercase animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
                style={{ backgroundSize: "200% 100%" }}
              >
                WHAT I DO
              </div>
            </div>
            <h2 className="text-3xl md:text-6xl font-display font-medium leading-[1.1] text-foreground">
              Engineering Data &amp; <br />
              <span className="text-[var(--highlight)]">Scalable Systems</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              I specialize in combining robust data lakehouse architectures and analytical intelligence
              with high-performance software engineering. Every system is built for scalability,
              fault-tolerance, and measurable business impact.
            </p>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <Link href="/project" prefetch={true}>
              <button
                type="button"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[var(--highlight)] text-black font-bold text-base shadow-xl hover:shadow-[0_0_25px_rgba(181,255,109,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                Explore Projects
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
