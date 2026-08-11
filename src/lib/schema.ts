import { siteConfig, workplaces } from "@/content/site";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { blogPosts } from "@/content/blog";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/profile.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    founder: { "@id": `${siteConfig.url}/about#person` },
    sameAs: Object.values(siteConfig.social),
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/about#person`,
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.title,
    image: `${siteConfig.url}${siteConfig.founder.image}`,
    description: siteConfig.founder.bio,
    url: `${siteConfig.url}/about`,
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    knowsAbout: [
      "Ecommerce Development",
      "Business Process Automation",
      "CRM Implementation",
      "Shopify Development",
      "Workflow Integration",
      "UX Design",
    ],
    sameAs: Object.values(siteConfig.social),
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function getCreativeWorkSchema(project: (typeof projects)[0]) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.excerpt,
    author: { "@id": `${siteConfig.url}/about#person` },
    creator: { "@id": `${siteConfig.url}/about#person` },
    datePublished: `${project.year}-01-01`,
    url: `${siteConfig.url}/work/${project.slug}`,
    about: workplaces[project.category].title,
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function getArticleSchema(post: (typeof blogPosts)[0]) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@id": `${siteConfig.url}/about#person` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    url: `${siteConfig.url}/insights/${post.slug}`,
  };
}

export function getReviewSchema() {
  return testimonials.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: t.rating,
      bestRating: 5,
    },
    author: {
      "@type": "Person",
      name: t.author,
    },
    reviewBody: t.quote,
    itemReviewed: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  }));
}

export function getItemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}
