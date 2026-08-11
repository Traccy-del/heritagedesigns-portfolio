import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, getProjectBySlug } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCreativeWorkSchema, getBreadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: project.title,
    description: project.excerpt,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          getCreativeWorkSchema(project),
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Work", url: `${siteConfig.url}/work` },
            { name: project.title, url: `${siteConfig.url}/work/${project.slug}` },
          ]),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container size="narrow">
          <Link href="/work" className="text-sm text-muted hover:text-accent transition-colors mb-8 inline-block">
            ← Back to Work
          </Link>
          <Badge category={project.category} />
          <h1 className="text-4xl lg:text-6xl mt-4 mb-2">{project.title}</h1>
          <p className="text-muted mb-2">{project.client} · {project.industry} · {project.year}</p>
          <p className="text-accent font-medium text-lg mb-8">{project.outcome}</p>
          <p className="text-lg text-muted leading-relaxed">{project.excerpt}</p>
        </Container>
      </Section>

      <Section variant="surface">
        <Container size="narrow">
          <div className="grid grid-cols-3 gap-6 mb-16 py-8 border-y border-border">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <p className="font-display text-3xl lg:text-4xl text-accent">{metric.value}</p>
                <p className="text-xs text-muted mt-1 uppercase tracking-wider">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-16">
            <div>
              <h2 className="text-3xl mb-4">The Challenge</h2>
              <p className="text-muted leading-relaxed">{project.challenge}</p>
            </div>

            <div>
              <h2 className="text-3xl mb-4">Our Approach</h2>
              <ul className="space-y-3">
                {project.approach.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-muted">
                    <span className="text-accent mt-1">→</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl mb-4">The Solution</h2>
              <p className="text-muted leading-relaxed">{project.solution}</p>
            </div>

            <div>
              <h2 className="text-3xl mb-4">Stack</h2>
              <div className="flex flex-wrap gap-3">
                {project.stack.map((tool) => (
                  <span key={tool} className="px-4 py-2 border border-border text-sm text-muted">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Button href="/contact" size="lg">Start a Similar Project</Button>
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
