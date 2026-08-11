"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/content/testimonials";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";

export function Testimonials() {
  return (
    <Section>
      <Container>
        <SectionHeader
          label="Testimonials"
          title="What clients say"
          description="Real results from businesses we've partnered with."
          align="center"
        />
        <MotionStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial) => (
            <MotionStaggerItem key={testimonial.author}>
              <motion.blockquote
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="glass-card p-8 flex flex-col h-full"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-accent text-sm">★</span>
                  ))}
                </div>
                <p className="text-muted leading-relaxed flex-1 mb-6 text-sm">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="border-t border-white/10 pt-4">
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-xs text-muted mt-1">{testimonial.role}, {testimonial.company}</p>
                </footer>
              </motion.blockquote>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </Container>
    </Section>
  );
}
