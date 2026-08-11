import { services } from "@/content/services";
import { workplaces } from "@/content/site";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Services",
  description: "Ecommerce development, business automation, and CRM implementation services by Heritagedesigns.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
        ])}
      />

      <Section className="pt-28 lg:pt-36">
        <Container>
          <SectionHeader
            label="Services"
            title="What we build"
            description="Three interconnected services that form complete digital systems for your business."
          />
        </Container>
      </Section>

      {services.map((service, index) => {
        const workplace = workplaces[service.category];
        return (
          <Section key={service.category} variant={index % 2 === 0 ? "surface" : "default"}>
            <Container>
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
                    {workplace.title}
                  </p>
                  <h2 className="text-4xl lg:text-5xl mb-4">{service.title}</h2>
                  <p className="text-muted leading-relaxed mb-8">{service.description}</p>
                  <div className="flex gap-4">
                    <Button href={`/work/${service.category}`}>View Work</Button>
                    <Button href={`/contact?type=${service.category}`} variant="outline">Get Started</Button>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-4">Deliverables</h3>
                  <ul className="space-y-2 mb-8">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-muted text-sm">
                        <span className="text-accent mt-0.5">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <h3 className="text-lg font-medium mb-4">Ideal for</h3>
                  <ul className="space-y-2">
                    {service.idealFor.map((item) => (
                      <li key={item} className="text-muted text-sm">· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </Section>
        );
      })}

      <CTA />
    </>
  );
}
