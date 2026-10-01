"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/portfolioData";
import { ArrowLeft, ExternalLink, FolderOpen } from "lucide-react";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [lang, setLang] = useState<"EN" | "ID">("EN");

  const projectIndex = FEATURED_PROJECTS.findIndex(
    (p) => p.slug === slug || (slug === "cabai-flow-agentic-data-standardization" && p.id === "proj-4")
  );
  const project = projectIndex !== -1 ? FEATURED_PROJECTS[projectIndex] : FEATURED_PROJECTS[0];

  const prevProject =
    projectIndex > 0
      ? FEATURED_PROJECTS[projectIndex - 1]
      : FEATURED_PROJECTS[FEATURED_PROJECTS.length - 1];
  const nextProject =
    projectIndex < FEATURED_PROJECTS.length - 1
      ? FEATURED_PROJECTS[projectIndex + 1]
      : FEATURED_PROJECTS[0];

  const caseStudyPoints =
    project.caseStudy && project.caseStudy[lang.toLowerCase() as "en" | "id"]
      ? project.caseStudy[lang.toLowerCase() as "en" | "id"]
      : [
          project.description,
          "Designed comprehensive user journeys and end-to-end interactive workflows.",
          "Constructed scalable component libraries with modern high-contrast styling.",
          "Implemented robust architecture with automated testing and continuous deployment."
        ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 1. Ethereal Ambient White Blur Glow at Top (Matching syfrsam.space) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none z-0 overflow-hidden">
        {/* Primary soft white/cream luminous blur blob */}
        <div
          className="absolute top-[-10%] left-[20%] w-[550px] h-[550px] rounded-full blur-[140px] opacity-25 dark:opacity-30 transition-all duration-1000"
          style={{ backgroundColor: project.accentBg || "#ffffff" }}
        />
        {/* Secondary ambient white halo for depth */}
        <div className="absolute top-[-5%] right-[20%] w-[400px] h-[400px] bg-white/15 dark:bg-white/10 rounded-full blur-[130px] opacity-35 dark:opacity-25" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-24">
        {/* 2. Top Centered Action Buttons: Back to Projects & Language Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/project"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border/80 bg-secondary/30 hover:bg-secondary/60 backdrop-blur-md text-xs md:text-sm font-medium tracking-wider text-muted-foreground hover:text-white uppercase font-display transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <div className="flex items-center rounded-full border border-border/80 p-1 bg-secondary/50 backdrop-blur-md text-xs font-semibold">
            <button
              onClick={() => setLang("EN")}
              className={`px-3 py-1 rounded-full transition-all ${
                lang === "EN"
                  ? "bg-[var(--highlight)] text-black shadow-sm font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("ID")}
              className={`px-3 py-1 rounded-full transition-all ${
                lang === "ID"
                  ? "bg-[var(--highlight)] text-black shadow-sm font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ID
            </button>
          </div>
        </div>

        {/* 3. Main Content Stack */}
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Project Title & Role/Year Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight leading-[1.1] max-w-3xl mx-auto">
              {project.title}
            </h1>
            <div className="text-foreground/80 font-display font-semibold text-sm md:text-base tracking-wider uppercase">
              {project.role} / {project.year}
            </div>
          </div>

          {/* 4. Hero Visual Frame (Clean Minimalist Mockup Frame or Real Artwork) */}
          <div
            className="relative aspect-[16/12] w-full rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex items-center justify-center p-8 md:p-14 group border border-border/40"
            style={{ backgroundColor: project.accentBg }}
          >
            {project.image ? (
              <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-border/60 transition-transform duration-700 group-hover:scale-[1.02]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 896px"
                  className="object-cover object-center"
                />
              </div>
            ) : (
              <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-black/20 bg-background/80 dark:bg-zinc-900/90 border border-border/60 flex flex-col items-center justify-center p-8 text-center transition-transform duration-700 group-hover:scale-[1.02]">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-[var(--highlight)] mb-4 border border-border shadow-inner">
                  <FolderOpen className="w-8 h-8" />
                </div>
                <span className="font-display font-medium text-xl sm:text-2xl text-foreground tracking-wide">
                  {project.title}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">
                  Project Showcase &amp; Architecture Preview
                </span>
              </div>
            )}
          </div>

          {/* 5. 3-Column Info Bar: Clean, Borderless Panel (No harsh box border / garis kotak) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-secondary/20 dark:bg-[#0c0c0c]/40 backdrop-blur-xl shadow-sm text-left">
            {/* Col 1: Technologies (Clean borderless tags) */}
            <div className="space-y-2 pb-4 md:pb-0 md:pr-6 md:border-r md:border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block font-mono">
                Technologies
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-medium text-foreground/90 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Col 2: Details */}
            <div className="space-y-2 pb-4 md:pb-0 md:px-6 md:border-r md:border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block font-mono">
                Details
              </span>
              <div className="space-y-1.5 text-xs text-foreground/90 font-medium pt-1">
                <p className="flex justify-between md:block">
                  <span className="text-muted-foreground">Category: </span>
                  <span className="text-foreground">{project.category}</span>
                </p>
                <p className="flex justify-between md:block">
                  <span className="text-muted-foreground">Year: </span>
                  <span className="text-foreground font-mono">{project.year}</span>
                </p>
              </div>
            </div>

            {/* Col 3: Project Links */}
            <div className="space-y-2 md:pl-6 flex flex-col justify-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1 font-mono">
                Project Links
              </span>
              <div className="flex gap-2 pt-1">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Live demo preview will be linked to your repository deployment.");
                  }}
                  className="flex-1"
                >
                  <button className="w-full py-2.5 px-3 rounded-xl bg-[var(--highlight)] text-black hover:opacity-90 font-bold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 shadow-md shadow-[var(--highlight)]/20 cursor-pointer">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* 6. Case Study & Details */}
          <div className="space-y-6 text-left max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground border-b border-border/80 pb-4 tracking-tight flex items-center gap-2">
              <div className="w-1.5 h-6 bg-[var(--highlight)] rounded-full"></div>
              {lang === "EN" ? "Case Study & Details" : "Studi Kasus & Detail"}
            </h2>

            <div className="prose prose-zinc dark:prose-invert max-w-none text-left select-text">
              <div className="space-y-4">
                {caseStudyPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-[var(--highlight)] mt-1.5 text-xs shrink-0">✦</span>
                    <p className="text-foreground/90 font-sans text-base md:text-lg leading-relaxed font-light">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 7. More Works (Previous & Next Project Navigation Cards) */}
          <div className="border-t border-border/80 pt-16 mt-16 max-w-3xl mx-auto space-y-8">
            <h3 className="text-xl md:text-2xl font-display font-medium text-center text-foreground tracking-tight">
              More Works
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Prev Project Card */}
              <Link href={`/project/${prevProject.slug}`} className="group block">
                <div
                  className="relative p-6 rounded-2xl overflow-hidden flex items-center justify-between gap-4 h-32 transition-all duration-500 group-hover:scale-[1.01] group-hover:shadow-lg border border-border/40"
                  style={{ backgroundColor: `${prevProject.accentBg}20` }}
                >
                  <div className="flex-1 space-y-1 relative z-10 text-left">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1 group-hover:text-[var(--highlight)] transition-colors">
                      ← Previous Project
                    </span>
                    <h4 className="text-base md:text-lg font-display font-medium text-foreground group-hover:underline truncate max-w-[180px] leading-snug">
                      {prevProject.title}
                    </h4>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide">
                      {prevProject.category}
                    </p>
                  </div>

                  <div
                    className="w-24 h-20 rounded-xl overflow-hidden border border-border/60 relative shadow-sm shrink-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
                    style={{ backgroundColor: prevProject.accentBg }}
                  >
                    {prevProject.image ? (
                      <Image
                        src={prevProject.image}
                        alt={prevProject.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <FolderOpen className="w-6 h-6 text-foreground/60" />
                    )}
                  </div>
                </div>
              </Link>

              {/* Next Project Card */}
              <Link href={`/project/${nextProject.slug}`} className="group block">
                <div
                  className="relative p-6 rounded-2xl overflow-hidden flex items-center justify-between gap-4 h-32 transition-all duration-500 group-hover:scale-[1.01] group-hover:shadow-lg border border-border/40"
                  style={{ backgroundColor: `${nextProject.accentBg}20` }}
                >
                  <div className="flex-1 space-y-1 relative z-10 text-left">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1 group-hover:text-[var(--highlight)] transition-colors">
                      Next Project →
                    </span>
                    <h4 className="text-base md:text-lg font-display font-medium text-foreground group-hover:underline truncate max-w-[180px] leading-snug">
                      {nextProject.title}
                    </h4>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide">
                      {nextProject.category}
                    </p>
                  </div>

                  <div
                    className="w-24 h-20 rounded-xl overflow-hidden border border-border/60 relative shadow-sm shrink-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-1"
                    style={{ backgroundColor: nextProject.accentBg }}
                  >
                    {nextProject.image ? (
                      <Image
                        src={nextProject.image}
                        alt={nextProject.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <FolderOpen className="w-6 h-6 text-foreground/60" />
                    )}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
