import React from "react";
import Link from "next/link";
import { PERSONAL_INFO, FEATURED_PROJECTS } from "@/data/portfolioData";
import { PrismBackground } from "@/components/PrismBackground";
import { TechMarquee } from "@/components/TechMarquee";
import { ScrollRevealAbout } from "@/components/ScrollRevealAbout";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { AwardsList } from "@/components/AwardsList";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden flex flex-col justify-between">
        {/* Interactive WebGL Venetian Blinds Background with Spotlight */}
        <PrismBackground />

        <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-28 sm:pt-32 md:pt-36 pb-6 sm:pb-8 flex flex-col justify-between relative z-10 pointer-events-none">
          <div className="relative z-10 flex flex-col gap-6 md:gap-8 pointer-events-auto">
            {/* Status dot */}
            <div className="flex items-center gap-3">
              <div className="relative w-3 h-3">
                <div className="absolute inset-0 rounded-full bg-[var(--highlight)] animate-ping opacity-75" />
                <div className="relative w-3 h-3 rounded-full bg-[var(--highlight)] shadow-[0_0_15px_var(--highlight)]" />
              </div>
              <span className="text-xs sm:text-sm md:text-base font-medium text-muted-foreground tracking-[0.2em] font-display uppercase">
                Hello, It's me {PERSONAL_INFO.shortName}
              </span>
            </div>

            {/* Giant Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[4.75rem] xl:text-[5.25rem] 2xl:text-8xl font-display font-medium text-foreground tracking-[-0.035em] leading-[1.04] max-w-5xl xl:max-w-6xl select-none">
              Turning data into insight &amp; engineering ideas into{" "}
              <span className="text-[var(--highlight)] drop-shadow-sm inline-block hover:scale-[1.02] transition-transform duration-300 origin-left">
                digital solutions
              </span>
              .
            </h1>

            {/* Bio */}
            <p className="max-w-2xl text-muted-foreground text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Social Links and Scroll Bar */}
          <div className="relative z-10 mt-12 md:mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pointer-events-auto">
            <div className="flex flex-wrap gap-6 text-xs md:text-sm font-medium tracking-widest text-muted-foreground uppercase font-display">
              {PERSONAL_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--highlight)] flex items-center gap-1 transition-colors group"
                >
                  {s.label}
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              ))}
            </div>

            {/* Scroll Down Pill matching reference */}
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-secondary/30 hover:bg-secondary/60 backdrop-blur-sm text-xs md:text-sm font-medium tracking-wider text-muted-foreground hover:text-white uppercase font-display transition-all"
            >
              Scroll Down
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack Marquee (Directly docked with 0 margin/gap, pure black bg) */}
      <TechMarquee />

      {/* Interactive Scroll Reveal About Section (fade in/out on scroll, pure black bg) */}
      <ScrollRevealAbout />

      {/* Selected Works (Featured Projects with pure black background matching tech stack) */}
      <section id="projects" className="w-full bg-black py-20 sm:py-28 relative z-10 border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionHeader
              badge="Selected Works"
              title={
                <>
                  Featured <br /> Projects
                </>
              }
              subtitle="A curated selection showcasing my expertise and the achieved results."
            />

            <Link
              href="/project"
              prefetch={true}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary/80 hover:bg-secondary text-foreground border border-border font-medium text-sm transition-all group shrink-0 self-start md:self-end"
            >
              View All Projects
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* 2-column Grid of Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {FEATURED_PROJECTS.filter((p) => p.featured).map((project, index) => (
              <ProjectCard key={project.id} project={project} priority={index === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Subsequent Sections Container */}
      <div className="flex flex-col gap-24 sm:gap-32 mt-16 sm:mt-24">
        {/* Career Path (Experience Timeline) */}
        <section id="experience" className="container mx-auto px-6 py-12">
          <SectionHeader
            badge="Career Path"
            title={
              <>
                My <span className="text-[var(--highlight)]">Experience</span>
              </>
            }
            subtitle="A timeline of my professional journey, highlighting key roles and contributions in the tech industry."
            align="center"
          />

          <ExperienceTimeline />
        </section>

        {/* Recognition (Awards and Certifications) */}
        <section className="container mx-auto px-6 pt-12 pb-6 border-t border-border">
          <SectionHeader
            badge="Recognition"
            title="Awards & Certifications"
            subtitle="Verified accomplishments, academic honours, and industry-standard accreditations."
          />

          <AwardsList />
        </section>
      </div>
    </div>
  );
}
