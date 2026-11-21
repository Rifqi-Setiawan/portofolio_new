"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectItem } from "@/data/portfolioData";
import { ArrowLeft, ExternalLink, FolderOpen, Github } from "lucide-react";
import { ProjectImageCarousel } from "@/components/ProjectImageCarousel";

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const [lang, setLang] = useState<"EN" | "ID">("EN");

  const caseStudyPoints = useMemo(() => {
    if (project.caseStudy && project.caseStudy[lang.toLowerCase() as "en" | "id"]) {
      return project.caseStudy[lang.toLowerCase() as "en" | "id"];
    }
    return [
      project.description,
      "Designed comprehensive user journeys and end-to-end interactive workflows.",
      "Constructed scalable component libraries with modern high-contrast styling.",
      "Implemented robust architecture with automated testing and continuous deployment.",
    ];
  }, [project, lang]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 1. Ethereal Ambient White Blur Glow at Top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute top-[-10%] left-[20%] w-[550px] h-[550px] rounded-full blur-[140px] opacity-25 dark:opacity-30 transition-all duration-1000"
          style={{ backgroundColor: project.accentBg || "#ffffff" }}
        />
        <div className="absolute top-[-5%] right-[20%] w-[400px] h-[400px] bg-white/15 dark:bg-white/10 rounded-full blur-[130px] opacity-35 dark:opacity-25" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-24">
        {/* 2. Top Action Buttons: Back to Projects & Language Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/project"
            prefetch={true}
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

          {/* 4. Hero Visual Frame / Interactive Image Carousel */}
          <ProjectImageCarousel
            images={project.images}
            fallbackImage={project.image}
            title={project.title}
            accentBg={project.accentBg}
          />

          {/* 5. 3-Column Info Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-secondary/20 dark:bg-[#0c0c0c]/40 backdrop-blur-xl shadow-sm text-left">
            {/* Col 1: Technologies */}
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
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[var(--highlight)] text-black hover:opacity-90 font-bold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 shadow-md shadow-[var(--highlight)]/20 cursor-pointer text-center"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo ↗
                  </a>
                ) : (
                  <button
                    onClick={() => {
                      alert("Live demo preview will be linked to your repository deployment.");
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[var(--highlight)] text-black hover:opacity-90 font-bold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 shadow-md shadow-[var(--highlight)]/20 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </button>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-foreground transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center border border-border/60 shrink-0"
                    title="View Source Repository on GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* 6. Case Study & Details */}
          <div className="space-y-6 text-left max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground border-b border-border/80 pb-4 tracking-tight flex items-center gap-2">
              <div className="w-1.5 h-6 bg-[var(--highlight)] rounded-full" />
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

          {/* 6b. System Architecture & Engineering Flow (WellMom) */}
          {project.slug === "wellmom-maternal-health" && (
            <div className="space-y-6 text-left max-w-3xl mx-auto pt-4">
              <div className="border-b border-border/80 pb-4">
                <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground tracking-tight flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-[var(--highlight)] rounded-full" />
                  {lang === "EN" ? "System Architecture & Data Pipeline" : "Arsitektur Sistem & Alur Data"}
                </h2>
              </div>

              <p className="text-foreground/80 font-sans text-sm md:text-base leading-relaxed font-light">
                {lang === "EN"
                  ? "Architectural overview connecting digital vital-sign self-monitoring, reactive Flutter mobile app, containerized FastAPI backend with clinical triage logic & Google Gemini AI assistant, and real-time clinical monitoring web dashboard for Puskesmas Semurup."
                  : "Arsitektur sistem menyeluruh yang menghubungkan pemantauan tanda vital mandiri, aplikasi mobile Flutter reaktif, backend FastAPI berbasis Docker dengan logika triase klinis & asisten Google Gemini AI, serta dashboard web monitoring klinis terpusat untuk Puskesmas Semurup."}
              </p>

              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-[#090d16] group">
                  <div className="px-4 py-2 bg-secondary/30 border-b border-border/60 text-xs font-mono text-muted-foreground">
                    <span>1. High-Level Multi-Tier Cloud Architecture</span>
                  </div>
                  <Image
                    src="/projects/wellmom_system_architecture.png"
                    alt="WellMom System Architecture & Data Flow Diagram"
                    width={1920}
                    height={1080}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-white group">
                  <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-700">
                    <span className="font-bold">2. ISO Standard Logic Flowchart (Triage & Clinical Decision)</span>
                  </div>
                  <Image
                    src="/projects/wellmom_flowchart_standard.png"
                    alt="WellMom ISO Standard Clinical Triage Flowchart"
                    width={1400}
                    height={1780}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 6c. Medallion Lakehouse & Data Pipeline Architecture (TechHiring) */}
          {project.slug === "techhiring-data-lakehouse-intelligence" && (
            <div className="space-y-6 text-left max-w-4xl mx-auto pt-4">
              <div className="border-b border-border/80 pb-4">
                <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground tracking-tight flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-[var(--highlight)] rounded-full" />
                  {lang === "EN" ? "Medallion Lakehouse & Pipeline Architecture" : "Arsitektur Medallion Lakehouse & Pipeline Data"}
                </h2>
              </div>

              <p className="text-foreground/80 font-sans text-sm md:text-base leading-relaxed font-light">
                {lang === "EN"
                  ? "Production-grade Medallion Lakehouse architecture ingesting 5 job portals with Token Bucket rate limiters, DuckDB columnar OLAP engine, dbt-duckdb dimensional star schema modeling, 5-layer automated quality gates (55 assertions), and Blue/Green zero-downtime atomic symlink publishing."
                  : "Arsitektur Medallion Lakehouse tingkat produksi yang mengalirkan telemetri 5 portal lowongan kerja dengan Token Bucket limiter, engine analitis DuckDB, pemodelan skema bintang dbt-duckdb, 5-layer data quality gates otomatis (55 asersi), serta publikasi Blue/Green zero-downtime via atomic symlink swap."}
              </p>

              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-white group">
                  <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-700">
                    <span className="font-bold">End-to-End Lakehouse Pipeline (Bronze → Silver → dbt Gold → 5-Layer QA → Blue/Green)</span>
                  </div>
                  <Image
                    src="/projects/techhiring_data_engineering_pipeline.png"
                    alt="TechHiring.id Medallion Lakehouse & Data Pipeline Architecture"
                    width={1920}
                    height={1080}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 6d. Medallion Lakehouse & Data Pipeline Architecture (Food Lakehouse) */}
          {project.slug === "national-food-inflation-lakehouse" && (
            <div className="space-y-6 text-left max-w-4xl mx-auto pt-4">
              <div className="border-b border-border/80 pb-4">
                <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground tracking-tight flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-[var(--highlight)] rounded-full" />
                  {lang === "EN" ? "Medallion Lakehouse & Pipeline Architecture" : "Arsitektur Medallion Lakehouse & Pipeline Data"}
                </h2>
              </div>

              <p className="text-foreground/80 font-sans text-sm md:text-base leading-relaxed font-light">
                {lang === "EN"
                  ? "Production-grade Medallion Lakehouse architecture ingesting 418 daily commodity spot prices across 38 Indonesian provinces from PIHPS Bank Indonesia and market telemetry, featuring DuckDB embedded columnar OLAP engine, dbt-core dimensional star schema modeling, 5-layer automated quality gates (55 assertions), SCD Type 2 price evolution, and hybrid Snowflake Cloud DW sync with sub-30ms FastAPI serving."
                  : "Arsitektur Medallion Lakehouse tingkat produksi yang mengalirkan 418 harga spot komoditas harian di 38 provinsi dari PIHPS Bank Indonesia dan telemetri pasar, dilengkapi engine analitis DuckDB, pemodelan skema bintang dbt-core, 5-layer data quality gates otomatis (55 asersi), pelacakan riwayat SCD Type 2, dan sinkronisasi Snowflake Cloud DW dengan latensi serving FastAPI sub-30ms."}
              </p>

              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-white group">
                  <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-700">
                    <span className="font-bold">End-to-End Lakehouse Pipeline (Bronze ZSTD → Silver SCD2 → dbt Gold Star Schema → 5-Layer QA → Snowflake & FastAPI)</span>
                  </div>
                  <Image
                    src="/projects/food_inflation_data_engineering_pipeline.png"
                    alt="National Food Inflation Lakehouse Medallion Pipeline Architecture"
                    width={1920}
                    height={1080}
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 6e. Workflow & Demo Boundaries (PartPilot) */}
          {project.slug === "partpilot" && (
            <div className="space-y-6 text-left max-w-4xl mx-auto pt-4">
              <div className="border-b border-border/80 pb-4">
                <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground tracking-tight flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-[var(--highlight)] rounded-full" />
                  {lang === "EN" ? "Workflow & Demo Boundaries" : "Alur & Batas Demo"}
                </h2>
              </div>

              <p className="text-foreground/80 font-sans text-sm md:text-base leading-relaxed font-light">
                {lang === "EN"
                  ? "Operational decision workflow and supporting data/tool architecture for the PartPilot hackathon prototype. Diagrams illustrate the end-to-end decision logic and technical annotations developed for ITB Agentic AI Hackathon 2026, operating in a bounded demo environment with synthetic stock/pricing and no physical stock transfers or financial procurement."
                  : "Alur keputusan operasional serta arsitektur data dan alat pendukung untuk prototipe hackathon PartPilot. Diagram menggambarkan logika keputusan menyeluruh dan anotasi teknis yang dikembangkan untuk ITB Agentic AI Hackathon 2026, beroperasi dalam batasan demo dengan data stok/harga sintetis tanpa perpindahan fisik persediaan atau pembelian riil."}
              </p>

              <div className="space-y-6">
                {/* 1. Alur PartPilot */}
                <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-white group">
                  <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-bold">
                      {lang === "EN" ? "1. Primary Operational Workflow (Technician Input to Manager Decision)" : "1. Alur Operasional Utama (Input Teknisi hingga Keputusan Manajer)"}
                    </span>
                    <a
                      href="/projects/partpilot-flow-id.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-blue-600 hover:text-blue-800 underline font-sans shrink-0"
                    >
                      {lang === "EN" ? "View Full-Size PNG ↗" : "Lihat Ukuran Penuh ↗"}
                    </a>
                  </div>
                  <div className="p-2 sm:p-4 bg-white flex justify-center">
                    <Image
                      src="/projects/partpilot-flow-id.png"
                      alt="PartPilot Operational Workflow Diagram (Alur PartPilot)"
                      width={3600}
                      height={2025}
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 font-sans">
                    {lang === "EN"
                      ? "Caption: Decision tree tracing technician reporting, optional reading tool analysis, work order confirmation, warehouse-specific identification, clarification loops, origin stock validation (skipping vendor quote requests when sufficient), deterministic costing, and manager demo PO selection."
                      : "Keterangan: Diagram alur menelusuri pelaporan teknisi, analisis alat baca opsional, konfirmasi perintah kerja, identifikasi barang per gudang, siklus klarifikasi, validasi stok gudang asal (melewati permintaan harga vendor jika cukup), perhitungan biaya deterministik, dan keputusan demo PO manajer."}
                  </div>
                </div>

                {/* 2. Data dan Alat */}
                <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl bg-white group">
                  <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-bold">
                      {lang === "EN" ? "2. Data & Tools Reference (Annotations [A] - [D])" : "2. Referensi Data & Alat (Anotasi [A] - [D])"}
                    </span>
                    <a
                      href="/projects/partpilot-legend-id.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-blue-600 hover:text-blue-800 underline font-sans shrink-0"
                    >
                      {lang === "EN" ? "View Full-Size PNG ↗" : "Lihat Ukuran Penuh ↗"}
                    </a>
                  </div>
                  <div className="p-2 sm:p-4 bg-white flex justify-center">
                    <Image
                      src="/projects/partpilot-legend-id.png"
                      alt="PartPilot Data and Tools Reference Diagram (Data dan Alat PartPilot)"
                      width={3600}
                      height={2025}
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 font-sans">
                    {lang === "EN"
                      ? "Caption: Engineering annotations mapping diagnostic tools [A], Markdown naming rules & PostgreSQL catalog validation [B], warehouse priority checking, quotation simulator & optional WhatsApp channel [C], and deterministic Decimal cost modeling with ReportLab demo PO PDF generation [D]."
                      : "Keterangan: Anotasi teknis memetakan alat analisis diagnostik [A], aturan penamaan Markdown & validasi katalog PostgreSQL [B], prioritas gudang asal, simulator penawaran & saluran WhatsApp opsional [C], serta pemodelan biaya Decimal deterministik dengan pembuatan PDF PO demo ReportLab [D]."}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. More Works (Previous & Next Project Navigation Cards) */}
          <div className="border-t border-border/80 pt-16 mt-16 max-w-3xl mx-auto space-y-8">
            <h3 className="text-xl md:text-2xl font-display font-medium text-center text-foreground tracking-tight">
              More Works
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Prev Project Card */}
              <Link
                href={`/project/${prevProject.slug}`}
                prefetch={true}
                className="group block"
              >
                <div
                  className="relative p-6 rounded-2xl overflow-hidden flex items-center justify-between gap-4 h-32 transition-all duration-300 group-hover:scale-[1.01] group-hover:shadow-lg border border-border/40"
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
                    className="w-24 h-20 rounded-xl overflow-hidden border border-border/60 relative shadow-sm shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1"
                    style={{ backgroundColor: prevProject.accentBg }}
                  >
                    {prevProject.image ? (
                      <Image
                        src={prevProject.image}
                        alt={prevProject.title}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <FolderOpen className="w-6 h-6 text-foreground/60" />
                    )}
                  </div>
                </div>
              </Link>

              {/* Next Project Card */}
              <Link
                href={`/project/${nextProject.slug}`}
                prefetch={true}
                className="group block"
              >
                <div
                  className="relative p-6 rounded-2xl overflow-hidden flex items-center justify-between gap-4 h-32 transition-all duration-300 group-hover:scale-[1.01] group-hover:shadow-lg border border-border/40"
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
                    className="w-24 h-20 rounded-xl overflow-hidden border border-border/60 relative shadow-sm shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1"
                    style={{ backgroundColor: nextProject.accentBg }}
                  >
                    {nextProject.image ? (
                      <Image
                        src={nextProject.image}
                        alt={nextProject.title}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="96px"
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
