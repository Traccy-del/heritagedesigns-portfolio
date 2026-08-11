"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { TiltCard } from "@/components/effects/TiltCard";
import type { Project } from "@/content/projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
  tilt?: boolean;
}

export function ProjectCard({ project, className, tilt = true }: ProjectCardProps) {
  const card = (
    <Link
      href={`/work/${project.slug}`}
      className={cn("group block glass-card p-6 lg:p-8 h-full relative overflow-hidden", className)}
      data-cursor="magnetic"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <Badge category={project.category} />
        <span className="text-sm font-bold text-accent-light whitespace-nowrap neo-badge px-2 py-0.5">
          {project.outcome}
        </span>
      </div>
      <h3 className="text-2xl lg:text-3xl mb-2 group-hover:gradient-text transition-all duration-300">
        {project.title}
      </h3>
      <p className="text-muted text-sm mb-4">{project.client} · {project.industry}</p>
      <p className="text-muted leading-relaxed text-sm">{project.excerpt}</p>
      <span className="inline-flex items-center gap-2 mt-6 text-xs font-bold uppercase tracking-widest text-foreground group-hover:text-accent transition-colors">
        View Case Study
        <motion.span className="inline-block" whileHover={{ x: 4 }}>→</motion.span>
      </span>
    </Link>
  );

  if (tilt) {
    return (
      <TiltCard maxTilt={8} scale={1.02} className="h-full">
        {card}
      </TiltCard>
    );
  }

  return card;
}
