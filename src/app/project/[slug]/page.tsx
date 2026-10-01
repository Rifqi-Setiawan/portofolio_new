import { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/portfolioData";
import { ProjectDetailView } from "@/components/ProjectDetailView";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return [
    ...FEATURED_PROJECTS.map((p) => ({ slug: p.slug })),
    { slug: "cabai-flow-agentic-data-standardization" },
  ];
}

export function generateMetadata({ params }: PageProps): Metadata {
  const projectIndex = FEATURED_PROJECTS.findIndex(
    (p) =>
      p.slug === params.slug ||
      (params.slug === "cabai-flow-agentic-data-standardization" && p.id === "proj-4")
  );

  const project = projectIndex !== -1 ? FEATURED_PROJECTS[projectIndex] : null;

  if (!project) {
    return {
      title: "Project Not Found | Rifqi Setiawan",
    };
  }

  return {
    title: `${project.title} | Rifqi Setiawan`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: PageProps) {
  const projectIndex = FEATURED_PROJECTS.findIndex(
    (p) =>
      p.slug === params.slug ||
      (params.slug === "cabai-flow-agentic-data-standardization" && p.id === "proj-4")
  );

  if (projectIndex === -1 && params.slug !== "cabai-flow-agentic-data-standardization") {
    notFound();
  }

  const project = projectIndex !== -1 ? FEATURED_PROJECTS[projectIndex] : FEATURED_PROJECTS[0];

  const prevProject =
    projectIndex > 0
      ? FEATURED_PROJECTS[projectIndex - 1]
      : FEATURED_PROJECTS[FEATURED_PROJECTS.length - 1];

  const nextProject =
    projectIndex < FEATURED_PROJECTS.length - 1
      ? FEATURED_PROJECTS[projectIndex + 1]
      : FEATURED_PROJECTS[0];

  return (
    <ProjectDetailView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
