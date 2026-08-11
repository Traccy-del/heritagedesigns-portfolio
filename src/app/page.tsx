import { Hero } from "@/components/sections/Hero";
import { WorkplaceCards } from "@/components/sections/WorkplaceCards";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { FounderStrip } from "@/components/sections/FounderStrip";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getReviewSchema, getItemListSchema } from "@/lib/schema";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          ...getReviewSchema(),
          getItemListSchema(
            projects.map((p) => ({
              name: p.title,
              url: `${siteConfig.url}/work/${p.slug}`,
            }))
          ),
        ]}
      />
      <Hero />
      <WorkplaceCards />
      <FeaturedProject />
      <Stats />
      <FounderStrip />
      <Testimonials />
      <Process />
      <CTA />
    </>
  );
}
