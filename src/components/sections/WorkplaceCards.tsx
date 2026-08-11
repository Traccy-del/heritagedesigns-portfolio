"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { workplaces } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";
import { TiltCard } from "@/components/effects/TiltCard";

const workplaceList = Object.values(workplaces);

const accentColors = ["border-accent/40", "border-accent-teal/40", "border-accent-rose/40"];
const tiltIntensity = [14, 12, 10];

export function WorkplaceCards() {
  return (
    <Section>
      <Container>
        <SectionHeader
          label="Workplaces"
          title="Three pillars of digital craft"
          description="Every business needs more than a website. We build interconnected systems across ecommerce, automation, and CRM."
        />
        <MotionStagger className="grid gap-8 md:grid-cols-3">
          {workplaceList.map((workplace, index) => (
            <MotionStaggerItem key={workplace.slug}>
              <TiltCard maxTilt={tiltIntensity[index]} scale={1.04} className="h-full">
                <Link
                  href={`/work/${workplace.slug}`}
                  className={`group block h-full glass-card p-8 lg:p-10 border-t-2 ${accentColors[index]} relative overflow-hidden`}
                  data-cursor="magnetic"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, rgba(245,158,11,0.05) 0%, transparent 50%)`,
                    }}
                  />
                  <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 neo-badge inline-block px-2 py-0.5">
                    {workplace.title}
                  </p>
                  <h3 className="relative text-3xl lg:text-4xl mb-4 group-hover:gradient-text transition-all duration-300">
                    {workplace.headline}
                  </h3>
                  <p className="relative text-muted leading-relaxed mb-8 text-sm">{workplace.description}</p>
                  <span className="relative inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground group-hover:text-accent transition-colors">
                    Explore
                    <motion.span
                      className="inline-block"
                      initial={{ x: 0 }}
                      whileHover={{ x: 6 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      →
                    </motion.span>
                  </span>
                </Link>
              </TiltCard>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </Container>
    </Section>
  );
}
