import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description: "Start your ecommerce, automation, or CRM project with Heritagedesigns. We reply within 24–48 hours.",
  path: "/contact",
});

const contactFaqs = [
  {
    question: "How quickly do you respond?",
    answer: "We respond to all inquiries within 24–48 hours. For urgent projects, mention your timeline in the message.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes. We offer a free 30-minute discovery call to understand your project and determine if we're a good fit.",
  },
];

interface ContactPageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultType = params.type ?? undefined;

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Contact", url: `${siteConfig.url}/contact` },
          ]),
          getFAQSchema(contactFaqs),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeader
                label="Contact"
                title="Start a project"
                description="Tell us about your ecommerce, automation, or CRM needs. We'll reply within 24–48 hours."
              />
              <div className="space-y-6 text-muted">
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-foreground mb-1">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-accent transition-colors">
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-foreground mb-1">Response time</p>
                  <p>24–48 hours</p>
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-foreground mb-1">Discovery call</p>
                  <p>Free 30-minute consultation available</p>
                </div>
              </div>
            </div>
            <div className="glass-strong rounded-2xl p-8 lg:p-10">
              <ContactForm defaultProjectType={defaultType} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
