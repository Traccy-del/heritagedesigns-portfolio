import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPersonSchema, getBreadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Olaniyi Inioluwa",
  description: `${siteConfig.founder.bio}`,
  path: "/about",
});

const timeline = [
  { year: "2020", event: "Started building ecommerce stores for local brands" },
  { year: "2021", event: "Expanded into workflow automation for retail clients" },
  { year: "2022", event: "Launched CRM implementation services" },
  { year: "2023", event: "Founded Heritagedesigns as a unified digital studio" },
  { year: "2024", event: "Delivered 20+ projects across ecommerce, automation, and CRM" },
  { year: "2025", event: "Scaling Heritagedesigns with integrated system builds" },
];

const skills = [
  "Ecommerce Development",
  "Shopify & WooCommerce",
  "Business Automation",
  "CRM Implementation",
  "UX Design",
  "API Integrations",
  "Workflow Design",
  "Performance Optimization",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getPersonSchema(),
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "About", url: `${siteConfig.url}/about` },
          ]),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden order-2 lg:order-1">
              <Image
                src={siteConfig.founder.image}
                alt={siteConfig.founder.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 400px"
                priority
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">About</p>
              <h1 className="text-5xl lg:text-6xl mb-4">{siteConfig.founder.name}</h1>
              <p className="text-muted uppercase tracking-wider text-sm mb-8">{siteConfig.founder.title}</p>
              <div className="prose-content space-y-4">
                <p>{siteConfig.founder.bio}</p>
                <p>
                  Heritagedesigns was born from a simple belief: digital systems should be built
                  with the same care and intention as physical craft. Every store, automation,
                  and CRM we build is designed to last — not just launch.
                </p>
              </div>
              <div className="mt-8 flex gap-6">
                <a href={siteConfig.social.linkedin} target="_blank" rel="me noopener noreferrer" className="text-sm font-medium uppercase tracking-wider text-muted hover:text-accent transition-colors">LinkedIn</a>
                <a href={siteConfig.social.github} target="_blank" rel="me noopener noreferrer" className="text-sm font-medium uppercase tracking-wider text-muted hover:text-accent transition-colors">GitHub</a>
                <a href={siteConfig.social.twitter} target="_blank" rel="me noopener noreferrer" className="text-sm font-medium uppercase tracking-wider text-muted hover:text-accent transition-colors">Twitter</a>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="surface">
        <Container>
          <SectionHeader label="Expertise" title="Skills & focus areas" />
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="px-4 py-2 border border-border bg-background text-sm text-muted">
                {skill}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <SectionHeader label="Journey" title="Timeline" align="center" />
          <div className="space-y-0">
            {timeline.map((item) => (
              <div key={item.year} className="flex gap-6 pb-8 border-l-2 border-accent pl-8 relative">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent" />
                <div>
                  <p className="text-sm font-medium text-accent mb-1">{item.year}</p>
                  <p className="text-muted">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTA title="Let's work together" description="Ready to build your next ecommerce, automation, or CRM project?" />
    </>
  );
}
