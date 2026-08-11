import { workplaces, siteConfig } from "@/content/site";
import { getProjectsByCategory } from "@/content/projects";
import { faqsByCategory } from "@/content/faqs";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getFAQSchema, getItemListSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const category = "automation" as const;
const workplace = workplaces[category];
const categoryProjects = getProjectsByCategory(category);
const faqs = faqsByCategory[category];

export const metadata = createMetadata({
  title: workplace.title,
  description: workplace.description,
  path: `/work/${category}`,
});

export default function AutomationWorkplacePage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Work", url: `${siteConfig.url}/work` },
            { name: workplace.title, url: `${siteConfig.url}/work/${category}` },
          ]),
          getFAQSchema(faqs),
          getItemListSchema(
            categoryProjects.map((p) => ({
              name: p.title,
              url: `${siteConfig.url}/work/${p.slug}`,
            }))
          ),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container>
          <SectionHeader
            label={workplace.title}
            title={workplace.headline}
            description={workplace.description}
          />
          <div className="flex flex-wrap gap-3 mb-12">
            {workplace.tools.map((tool) => (
              <span key={tool} className="px-3 py-1 text-xs border border-border text-muted uppercase tracking-wider">
                {tool}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="surface">
        <Container>
          <h2 className="text-3xl mb-8">Case studies</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categoryProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </Section>

      <FAQSection faqs={faqs} />

      <CTA
        title="Ready to automate your business?"
        description="Let's eliminate manual work and save your team hours every week."
        href="/contact?type=automation"
      />
    </>
  );
}
