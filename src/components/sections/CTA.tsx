"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { TiltCard } from "@/components/effects/TiltCard";

interface CTAProps {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
}

export function CTA({
  title = "Ready to build something lasting?",
  description = "Let's discuss your ecommerce, automation, or CRM project.",
  href = "/contact",
  label = "Start a Project",
}: CTAProps) {
  return (
    <Section variant="dark">
      <Container>
        <MotionReveal>
          <TiltCard maxTilt={4} scale={1.01} glare={false}>
            <div className="relative text-center max-w-2xl mx-auto glass-strong rounded-3xl p-12 lg:p-16 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-accent/20 blur-3xl rounded-full pointer-events-none" />
              <h2 className="text-4xl lg:text-5xl mb-4 relative">{title}</h2>
              <p className="mb-8 text-lg text-muted relative">{description}</p>
              <Button href={href} size="lg">{label}</Button>
            </div>
          </TiltCard>
        </MotionReveal>
      </Container>
    </Section>
  );
}
