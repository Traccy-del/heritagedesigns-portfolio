"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface FAQSectionProps {
  faqs: { question: string; answer: string }[];
  title?: string;
}

export function FAQSection({ faqs, title = "Frequently asked questions" }: FAQSectionProps) {
  return (
    <section className="py-16 lg:py-20">
      <Container size="narrow">
        <MotionReveal>
          <h2 className="text-3xl lg:text-4xl mb-4 text-center">{title}</h2>
          <div className="shimmer-line max-w-xs mx-auto mb-10" />
        </MotionReveal>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <details className="group glass-card overflow-hidden">
                <summary className="cursor-pointer px-6 py-5 font-bold text-sm text-foreground hover:text-accent transition-colors list-none flex justify-between items-center">
                  {faq.question}
                  <span className="text-accent ml-4 group-open:rotate-45 transition-transform duration-300 text-xl font-light">+</span>
                </summary>
                <div className="px-6 pb-5 text-muted leading-relaxed border-t border-white/5">
                  <p className="pt-4 text-sm">{faq.answer}</p>
                </div>
              </details>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
