"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";

export function Stats() {
  return (
    <Section variant="dark">
      <Container>
        <MotionStagger className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {siteConfig.stats.map((stat) => (
            <MotionStaggerItem key={stat.label}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass-card p-6 lg:p-8 text-center lg:text-left"
              >
                <p className="font-display text-4xl lg:text-5xl gradient-text mb-2">{stat.value}</p>
                <p className="text-xs text-muted uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </Container>
    </Section>
  );
}
