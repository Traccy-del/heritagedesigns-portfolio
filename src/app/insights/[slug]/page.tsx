import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, getBlogPostBySlug } from "@/content/blog";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { formatCategory } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          getArticleSchema(post),
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Insights", url: `${siteConfig.url}/insights` },
            { name: post.title, url: `${siteConfig.url}/insights/${post.slug}` },
          ]),
        ]}
      />

      <Section className="pt-28 lg:pt-36">
        <Container size="narrow">
          <Link href="/insights" className="text-sm text-muted hover:text-accent transition-colors mb-8 inline-block">
            ← Back to Insights
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium uppercase tracking-wider text-accent">
              {formatCategory(post.category)}
            </span>
            <span className="text-xs text-muted">{post.readTime}</span>
            <time className="text-xs text-muted">{post.date}</time>
          </div>
          <h1 className="text-4xl lg:text-5xl mb-8">{post.title}</h1>
          <div className="prose-content">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </Section>

      <CTA
        title="Need help with your project?"
        description="Let's discuss how we can help with your ecommerce, automation, or CRM needs."
      />
    </>
  );
}
