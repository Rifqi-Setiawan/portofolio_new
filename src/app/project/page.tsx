"use client";

import React, { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { FEATURED_PROJECTS, TECH_STACK } from "@/data/portfolioData";
import { SplitText } from "@/components/SplitText";
import { TechMarquee } from "@/components/TechMarquee";
import { ProjectCard } from "@/components/ProjectCard";

const CATEGORIES = ["All", ...Array.from(new Set(FEATURED_PROJECTS.map((p) => p.category)))];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return selectedCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectCategory = useCallback((cat: string) => {
    setSelectedCategory(cat);
  }, []);

  return (
    <div className="w-full min-h-screen bg-black text-foreground pt-36 sm:pt-40 md:pt-44 pb-20">
      {/* Hero Header Section */}
      <section className="container mx-auto px-6 flex flex-col items-center text-center">
        {/* Shiny Badge: ✦ PORTFOLIO */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#b5ff6d]/30 bg-[#b5ff6d]/5 backdrop-blur-sm mb-6 select-none shadow-[0_0_15px_rgba(181,255,109,0.1)]"
        >
          <span className="text-base text-[#b5ff6d]">✦</span>
          <span
            className="inline-block text-transparent bg-clip-text text-xs font-medium font-display uppercase tracking-[0.2em] animate-shine bg-[linear-gradient(120deg,rgba(181,255,109,1)_0%,rgba(181,255,109,1)_40%,rgba(255,255,255,1)_50%,rgba(181,255,109,1)_60%,rgba(181,255,109,1)_100%)]"
            style={{ backgroundSize: "200% 100%" }}
          >
            PORTFOLIO
          </span>
        </motion.div>

        {/* Animated Headline with Character Split Reveal */}
        <SplitText
          text="Selected Works"
          className="text-5xl sm:text-6xl md:text-7xl font-display font-medium text-white tracking-tight leading-[0.95] mb-6"
          delay={0.08}
          stagger={0.025}
          duration={0.45}
          textAlign="center"
        />

        {/* Subtitle with Fade Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-4"
        >
          Explore a curated selection of my projects, showcasing technical expertise and creative solutions.
        </motion.p>
      </section>

      {/* Technology Stack Marquee Ribbon (Edge-to-edge bordered ribbon, pure black bg) */}
      <div className="w-full bg-black overflow-hidden relative z-20 border-y border-white/10 py-6 md:py-8 my-12 sm:my-14">
        <TechMarquee />
      </div>

      {/* Category Filter Pills */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleSelectCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-200 border ${
                selectedCategory === cat
                  ? "bg-[#b5ff6d] text-black border-[#b5ff6d] shadow-[0_0_18px_rgba(181,255,109,0.35)] font-semibold"
                  : "bg-white/5 text-zinc-400 border-white/10 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <section className="container mx-auto px-6 pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>
      </section>

      {/* My Tech Stack Section */}
      <section className="container mx-auto px-6 pb-32">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-display font-medium text-white tracking-tight">
            My Tech Stack
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base sm:text-lg">
            Tools and technologies I use to bring ideas to life.
          </p>
        </div>

        {/* Fluid Centered Flex-Wrap Tag Cloud */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-5xl mx-auto">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="relative overflow-hidden cursor-pointer group bg-[#0c0c0c] border border-zinc-800 hover:border-zinc-700 transition-colors duration-200 shadow-sm rounded-xl"
              style={{ width: "fit-content", height: "fit-content" }}
            >
              {/* Subtle 45deg Shimmer Overlay on Hover */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(-45deg, rgba(0, 0, 0, 0) 60%, rgba(255, 255, 255, 0.08) 70%, rgba(0, 0, 0, 0) 100%)",
                  backgroundSize: "250% 250%",
                }}
              />

              <div className="relative z-20 h-full w-full">
                <div className="flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3">
                  <div className="w-5 h-5 relative flex items-center justify-center shrink-0">
                    <img
                      alt={tech.name}
                      className="w-full h-full object-contain"
                      src={tech.icon}
                      loading="lazy"
                      decoding="async"
                      width={20}
                      height={20}
                    />
                  </div>
                  <span className="text-sm font-medium font-satoshi text-zinc-300 group-hover:text-white transition-colors whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
