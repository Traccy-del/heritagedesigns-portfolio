"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FounderStrip() {
  return (
    <Section>
      <Container>
        <MotionReveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center glass-strong rounded-3xl p-8 lg:p-12 overflow-hidden">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden neo-card-accent"
            >
              <Image
                src={siteConfig.founder.image}
                alt={siteConfig.founder.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </motion.div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent neo-badge inline-block px-3 py-1 mb-4">
                Founder
              </p>
              <h2 className="text-4xl lg:text-5xl mb-4">{siteConfig.founder.name}</h2>
              <p className="text-muted text-xs uppercase tracking-widest mb-6">{siteConfig.founder.title}</p>
              <p className="text-muted leading-relaxed mb-8">{siteConfig.founder.shortBio}</p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors neo-btn px-4 py-2 bg-accent/10 border-foreground"
              >
                Read my story →
              </Link>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
