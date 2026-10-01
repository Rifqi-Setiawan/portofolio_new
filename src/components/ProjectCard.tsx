import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectItem } from "@/data/portfolioData";
import { ArrowUpRight, FolderOpen } from "lucide-react";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

function ProjectCardComponent({ project, priority = false }: ProjectCardProps) {
  return (
    <Link
      href={`/project/${project.slug}`}
      prefetch={true}
      className="group flex flex-col gap-6 block"
    >
      {/* 1. Top Visual Frame with 3D Tilt, Hover Lift & Pop-Out Corner Arrow */}
      <div
        className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-visible flex items-center justify-center p-8 md:p-12 transition-transform duration-500 group-hover:scale-[0.98] border border-border/40 shadow-lg"
        style={{ backgroundColor: project.accentBg }}
      >
        {/* Inner Card Preview Frame */}
        {project.image ? (
          <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-black/15 border border-border/60 transform transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-2 group-hover:rotate-1">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center"
              priority={priority}
              loading={priority ? undefined : "lazy"}
              decoding="async"
            />
          </div>
        ) : (
          <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-black/15 bg-background/80 dark:bg-zinc-900/90 border border-border/60 flex flex-col items-center justify-center p-6 sm:p-8 text-center transform transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-2 group-hover:rotate-1">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:text-[var(--highlight)] group-hover:scale-110 transition-all duration-300 mb-3 sm:mb-4 border border-border shadow-inner">
              <FolderOpen className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <span className="font-display font-medium text-lg sm:text-xl text-foreground tracking-wide line-clamp-1">
              {project.title}
            </span>
            <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest mt-1">
              Project Architecture &amp; Prototype
            </span>
          </div>
        )}

        {/* Floating Round Black Pop-Out Arrow Button on Hover */}
        <div className="absolute -bottom-5 -right-5 md:-bottom-7 md:-right-7 w-16 h-16 md:w-20 md:h-20 bg-black text-white rounded-full flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-300 origin-center z-20 hover:bg-[var(--highlight)] hover:text-black border border-white/10 cursor-pointer">
          <ArrowUpRight className="w-8 h-8 md:w-10 md:h-10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* 2. Bottom Details Row: Title, Role, Tech Badges, and Year Pill */}
      <div className="flex justify-between items-start px-2">
        <div className="flex flex-col gap-2 max-w-[75%]">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-foreground group-hover:text-[var(--highlight)] transition-colors leading-tight">
            {project.title}
          </h3>
          <span className="text-muted-foreground font-medium text-xs sm:text-sm uppercase tracking-wider">
            {project.role}
          </span>

          {/* Technology Badges with +N Overflow Count */}
          <div className="flex flex-wrap gap-2 mt-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide bg-secondary/50 border border-border text-muted-foreground rounded-md group-hover:border-[var(--highlight)]/30 group-hover:text-[var(--highlight)] transition-colors"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2.5 py-1 text-[10px] font-medium bg-secondary/50 border border-border text-muted-foreground rounded-md">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Year Badge */}
        <div className="flex flex-col items-end">
          <span className="text-muted-foreground font-mono text-xs sm:text-sm border border-border px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full">
            {project.year}
          </span>
        </div>
      </div>
    </Link>
  );
}

export const ProjectCard = React.memo(ProjectCardComponent);
