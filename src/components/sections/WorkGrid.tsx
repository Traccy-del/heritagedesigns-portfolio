"use client";

import { useState, useMemo } from "react";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { WorkplaceCategory } from "@/content/site";
import { cn } from "@/lib/utils";

const categories: { label: string; value: "all" | WorkplaceCategory }[] = [
  { label: "All", value: "all" },
  { label: "Ecommerce", value: "ecommerce" },
  { label: "Automation", value: "automation" },
  { label: "CRM", value: "crm" },
];

interface WorkGridProps {
  initialCategory?: WorkplaceCategory;
}

export function WorkGrid({ initialCategory }: WorkGridProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | WorkplaceCategory>(
    initialCategory ?? "all"
  );
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = activeCategory === "all" || project.category === activeCategory;
      const searchLower = search.toLowerCase();
      const matchesSearch =
        !search ||
        project.title.toLowerCase().includes(searchLower) ||
        project.client.toLowerCase().includes(searchLower) ||
        project.excerpt.toLowerCase().includes(searchLower);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                "px-4 py-2 text-sm font-medium uppercase tracking-wider border transition-colors",
                activeCategory === cat.value
                  ? "border-accent bg-accent text-white"
                  : "border-border text-muted hover:border-foreground hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-border bg-surface text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent min-w-[200px]"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted text-center py-12">No projects match your search.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
