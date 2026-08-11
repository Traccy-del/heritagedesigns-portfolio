import { blogPosts } from "@/content/blog";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { InsightsGrid } from "@/components/sections/InsightsGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Insights",
  description: "Articles on ecommerce development, business automation, CRM, and building digital systems that last.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Insights", url: `${siteConfig.url}/insights` },
          ]),
          getItemListSchema(
            blogPosts.map((p) => ({
              name: p.title,
              url: `${siteConfig.url}/insights/${p.slug}`,
            }))
          ),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container>
          <SectionHeader
            label="Insights"
            title="Articles & guides"
            description="Practical insights on ecommerce, automation, CRM, and building systems that scale."
          />
          <InsightsGrid />
        </Container>
      </Section>
    </>
  );
}
