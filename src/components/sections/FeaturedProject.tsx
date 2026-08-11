"use client";

import { motion } from "framer-motion";
import { getFeaturedProject } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FeaturedProject() {
  const project = getFeaturedProject();

  return (
    <Section>
      <Container>
        <SectionHeader label="Featured" title="Spotlight project" />
        <MotionReveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-0 items-stretch neo-card-accent overflow-hidden">
            <div className="p-8 lg:p-12 glass-strong">
              <Badge category={project.category} />
              <h3 className="text-4xl lg:text-5xl mt-4 mb-2">{project.title}</h3>
              <p className="text-muted text-sm mb-6">{project.client} · {project.industry}</p>
              <p className="text-muted leading-relaxed mb-8">{project.excerpt}</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {project.metrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-3 text-center"
                  >
                    <p className="text-xl lg:text-2xl font-display gradient-text">{metric.value}</p>
                    <p className="text-xs text-muted mt-1 uppercase tracking-wider">{metric.label}</p>
                  </motion.div>
                ))}
              </div>
              <Button href={`/work/${project.slug}`}>View Case Study</Button>
            </div>
            <div className="relative aspect-[4/3] lg:aspect-auto flex items-center justify-center overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(45,212,191,0.1) 100%)",
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-center p-8"
              >
                <p className="font-display text-5xl lg:text-7xl gradient-text mb-2">{project.outcome}</p>
                <p className="text-xs text-muted uppercase tracking-widest">{project.title}</p>
              </motion.div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
