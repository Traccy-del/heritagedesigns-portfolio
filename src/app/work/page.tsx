import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/schema";
import { projects } from "@/content/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Work",
  description: "Explore our portfolio of ecommerce, automation, and CRM projects. Real results for real businesses.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Work", url: `${siteConfig.url}/work` },
          ]),
          getItemListSchema(
            projects.map((p) => ({
              name: p.title,
              url: `${siteConfig.url}/work/${p.slug}`,
            }))
          ),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container>
          <SectionHeader
            label="Portfolio"
            title="Our work"
            description="Case studies across ecommerce, automation, and CRM — with measurable outcomes."
          />
          <WorkGrid />
        </Container>
      </Section>

      <CTA />
    </>
  );
}
