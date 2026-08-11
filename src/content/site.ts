export const siteConfig = {
  name: "Heritagedesigns",
  tagline: "Digital systems built to last.",
  description:
    "Heritagedesigns builds ecommerce stores, business automation, and CRM systems for brands that want lasting digital infrastructure. Founded by Olaniyi Inioluwa.",
  url: "https://heritagedesigns.com",
  email: "hello@heritagedesigns.com",
  founder: {
    name: "Olaniyi Inioluwa",
    title: "Founder & Digital Systems Designer",
    image: "/profile.png",
    bio: "Olaniyi Inioluwa is the founder of Heritagedesigns — a studio focused on ecommerce development, workflow automation, and CRM implementation. With a craft-first approach, Olaniyi helps businesses build digital systems that are elegant, scalable, and designed to last.",
    shortBio:
      "Founder of Heritagedesigns. I design and build ecommerce stores, automations, and CRM systems that help businesses scale with clarity.",
  },
  social: {
    linkedin: "https://linkedin.com/in/olaniyi-inioluwa",
    github: "https://github.com/olaniyi-inioluwa",
    twitter: "https://twitter.com/heritagedesigns",
  },
  stats: [
    { label: "Projects delivered", value: "24+" },
    { label: "Client satisfaction", value: "98%" },
    { label: "Avg. conversion lift", value: "35%" },
    { label: "Hours saved weekly", value: "20+" },
  ],
  process: [
    {
      step: "01",
      title: "Discover",
      description: "We map your goals, audience, and existing systems to define a clear project direction.",
    },
    {
      step: "02",
      title: "Design",
      description: "UX, visual direction, and system architecture — crafted before a single line of code.",
    },
    {
      step: "03",
      title: "Build",
      description: "Development with performance, SEO, and scalability built in from day one.",
    },
    {
      step: "04",
      title: "Scale",
      description: "Automation, CRM integration, and ongoing support so your systems grow with you.",
    },
  ],
  nav: [
    { label: "Home", href: "/" },
    {
      label: "Work",
      href: "/work",
      children: [
        { label: "All Work", href: "/work" },
        { label: "Ecommerce", href: "/work/ecommerce" },
        { label: "Automation", href: "/work/automation" },
        { label: "CRM", href: "/work/crm" },
      ],
    },
    { label: "Services", href: "/services" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type WorkplaceCategory = "ecommerce" | "automation" | "crm";

export const workplaces = {
  ecommerce: {
    slug: "ecommerce",
    title: "Ecommerce Workplace",
    headline: "Stores that convert and scale.",
    description:
      "Custom ecommerce builds — from storefront design to checkout optimization, inventory sync, and payment integrations.",
    tools: ["Shopify", "WooCommerce", "Stripe", "Liquid", "Next.js", "Sanity CMS"],
  },
  automation: {
    slug: "automation",
    title: "Automation Workplace",
    headline: "Workflows that save hours every week.",
    description:
      "Business process automation — order flows, inventory alerts, email sequences, and cross-platform integrations.",
    tools: ["Make", "Zapier", "n8n", "Webhooks", "API Integrations", "Custom Scripts"],
  },
  crm: {
    slug: "crm",
    title: "CRM Workplace",
    headline: "Customer relationships, organized.",
    description:
      "CRM setup and integration — lead pipelines, customer data sync, sales dashboards, and automated follow-ups.",
    tools: ["HubSpot", "Salesforce", "Pipedrive", "Notion", "Airtable", "Custom CRM"],
  },
} as const;
