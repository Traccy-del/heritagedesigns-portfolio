"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";

export function Process() {
  return (
    <Section>
      <Container>
        <SectionHeader
          label="Process"
          title="How we work"
          description="A clear, collaborative process from discovery to scale."
        />
        <MotionStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.process.map((step, index) => (
            <MotionStaggerItem key={step.step}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card p-6 h-full border-t-2 border-accent"
              >
                <p className="text-4xl font-display gradient-text mb-3 opacity-50">{step.step}</p>
                <h3 className="text-xl mb-3">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                {index < siteConfig.process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-accent/30" />
                )}
              </motion.div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </Container>
    </Section>
  );
}
