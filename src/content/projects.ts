import type { WorkplaceCategory } from "./site";

export interface Project {
  slug: string;
  title: string;
  category: WorkplaceCategory;
  client: string;
  industry: string;
  excerpt: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  challenge: string;
  approach: string[];
  solution: string;
  stack: string[];
  year: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "luxury-fashion-storefront",
    title: "Luxury Fashion Storefront",
    category: "ecommerce",
    client: "Maison Élégance",
    industry: "Fashion & Retail",
    excerpt: "A premium Shopify storefront with editorial product discovery and optimized checkout.",
    outcome: "+42% conversion rate",
    metrics: [
      { label: "Conversion lift", value: "42%" },
      { label: "Page load time", value: "1.8s" },
      { label: "Mobile revenue", value: "+58%" },
    ],
    challenge:
      "Maison Élégance had a dated online store that failed to reflect their premium brand. Mobile conversion was low and the checkout flow had a 68% abandonment rate.",
    approach: [
      "Conducted UX audit and customer journey mapping",
      "Redesigned product pages with editorial layout",
      "Implemented one-page checkout with express payment options",
      "Optimized Core Web Vitals for mobile-first performance",
    ],
    solution:
      "We rebuilt the entire storefront on Shopify with a custom theme, editorial product storytelling, and a streamlined checkout. The result is a boutique-feeling digital experience that converts.",
    stack: ["Shopify", "Liquid", "JavaScript", "Klaviyo", "Stripe"],
    year: "2025",
    featured: true,
  },
  {
    slug: "artisan-marketplace",
    title: "Artisan Marketplace Platform",
    category: "ecommerce",
    client: "Craft Collective",
    industry: "Marketplace",
    excerpt: "Multi-vendor marketplace with custom vendor dashboards and automated payouts.",
    outcome: "+120% vendor signups",
    metrics: [
      { label: "Vendor signups", value: "+120%" },
      { label: "Order volume", value: "+85%" },
      { label: "Support tickets", value: "-40%" },
    ],
    challenge:
      "Craft Collective needed a scalable marketplace where artisans could manage inventory, track orders, and receive automated payouts without manual intervention.",
    approach: [
      "Designed vendor onboarding and dashboard UX",
      "Built multi-vendor product catalog with filtering",
      "Integrated automated payout system via Stripe Connect",
      "Created vendor analytics and performance reports",
    ],
    solution:
      "A full marketplace platform on WooCommerce with custom vendor portals, automated commission calculations, and a discovery experience that highlights artisan stories.",
    stack: ["WooCommerce", "WordPress", "Stripe Connect", "PHP", "React"],
    year: "2025",
  },
  {
    slug: "health-beauty-dtc",
    title: "Health & Beauty DTC Store",
    category: "ecommerce",
    client: "Glow Naturals",
    industry: "Health & Beauty",
    excerpt: "Direct-to-consumer Shopify store with subscription model and personalized recommendations.",
    outcome: "+65% repeat purchases",
    metrics: [
      { label: "Repeat purchases", value: "+65%" },
      { label: "Subscription rate", value: "28%" },
      { label: "AOV increase", value: "+22%" },
    ],
    challenge:
      "Glow Naturals wanted to transition from marketplace sales to a owned DTC channel with subscriptions and personalized product recommendations.",
    approach: [
      "Built subscription flow with flexible delivery options",
      "Implemented product quiz for personalized recommendations",
      "Designed loyalty program integration",
      "Optimized email capture and abandoned cart recovery",
    ],
    solution:
      "A conversion-focused Shopify Plus store with subscription commerce, a product recommendation engine, and automated retention flows.",
    stack: ["Shopify Plus", "Recharge", "Klaviyo", "Next.js", "Algolia"],
    year: "2024",
  },
  {
    slug: "order-fulfillment-automation",
    title: "Order Fulfillment Automation",
    category: "automation",
    client: "SwiftShip Logistics",
    industry: "Logistics",
    excerpt: "End-to-end order processing automation from purchase to shipping notification.",
    outcome: "15 hrs saved weekly",
    metrics: [
      { label: "Time saved", value: "15 hrs/wk" },
      { label: "Error reduction", value: "92%" },
      { label: "Processing speed", value: "3x faster" },
    ],
    challenge:
      "SwiftShip manually processed orders across three platforms, leading to delays, errors, and 15+ hours of weekly manual work.",
    approach: [
      "Mapped existing order flow across all platforms",
      "Built Make.com automation scenarios for order sync",
      "Integrated shipping label generation and tracking updates",
      "Set up error alerts and fallback workflows",
    ],
    solution:
      "A fully automated order pipeline that syncs orders, generates labels, updates inventory, and sends customer notifications — with zero manual intervention.",
    stack: ["Make", "Shopify API", "ShipStation", "Slack", "Google Sheets"],
    year: "2025",
    featured: true,
  },
  {
    slug: "inventory-sync-system",
    title: "Multi-Channel Inventory Sync",
    category: "automation",
    client: "Urban Threads",
    industry: "Fashion Retail",
    excerpt: "Real-time inventory synchronization across Shopify, Amazon, and in-store POS.",
    outcome: "Zero overselling incidents",
    metrics: [
      { label: "Overselling", value: "0 incidents" },
      { label: "Sync latency", value: "<30 sec" },
      { label: "Stock accuracy", value: "99.8%" },
    ],
    challenge:
      "Urban Threads sold across Shopify, Amazon, and two physical locations but inventory was managed separately, causing frequent overselling and stock discrepancies.",
    approach: [
      "Audited inventory flow across all sales channels",
      "Built real-time sync using webhooks and API integrations",
      "Created low-stock alert system with automated reorder triggers",
      "Implemented conflict resolution for simultaneous sales",
    ],
    solution:
      "A centralized inventory hub that syncs stock levels in real time across all channels, with automated alerts and reorder workflows.",
    stack: ["n8n", "Shopify", "Amazon SP-API", "Square POS", "Airtable"],
    year: "2024",
  },
  {
    slug: "client-onboarding-automation",
    title: "Client Onboarding Automation",
    category: "automation",
    client: "Peak Agency",
    industry: "Digital Agency",
    excerpt: "Automated client onboarding from contract signing to project kickoff.",
    outcome: "80% faster onboarding",
    metrics: [
      { label: "Onboarding time", value: "-80%" },
      { label: "Client satisfaction", value: "4.9/5" },
      { label: "Manual steps", value: "-12" },
    ],
    challenge:
      "Peak Agency spent 3–5 days onboarding each new client with manual document collection, account setup, and welcome sequences.",
    approach: [
      "Designed automated onboarding workflow in Zapier",
      "Integrated DocuSign, Google Drive, and project management tools",
      "Built welcome email sequences and client portal setup",
      "Created status dashboard for account managers",
    ],
    solution:
      "An end-to-end onboarding automation that handles contracts, document collection, tool provisioning, and welcome communications in under 4 hours.",
    stack: ["Zapier", "DocuSign", "Notion", "Google Workspace", "Slack"],
    year: "2025",
  },
  {
    slug: "sales-pipeline-crm",
    title: "Sales Pipeline CRM",
    category: "crm",
    client: "Vertex Solutions",
    industry: "B2B SaaS",
    excerpt: "Custom HubSpot CRM setup with automated lead scoring and pipeline management.",
    outcome: "+55% lead conversion",
    metrics: [
      { label: "Lead conversion", value: "+55%" },
      { label: "Sales cycle", value: "-30%" },
      { label: "Pipeline visibility", value: "100%" },
    ],
    challenge:
      "Vertex Solutions had leads scattered across spreadsheets and email. Sales reps had no visibility into pipeline status or lead priority.",
    approach: [
      "Configured HubSpot CRM with custom deal stages",
      "Built automated lead scoring based on engagement signals",
      "Created sales dashboards and reporting views",
      "Integrated email tracking and meeting scheduling",
    ],
    solution:
      "A fully configured HubSpot CRM with automated lead routing, scoring, and pipeline dashboards that gave the sales team complete visibility and faster close rates.",
    stack: ["HubSpot", "Zapier", "Google Calendar", "Slack", "Clearbit"],
    year: "2025",
    featured: true,
  },
  {
    slug: "customer-data-platform",
    title: "Unified Customer Data Platform",
    category: "crm",
    client: "Bloom Retail Group",
    industry: "Retail",
    excerpt: "Centralized customer profiles syncing data from ecommerce, email, and support channels.",
    outcome: "360° customer view",
    metrics: [
      { label: "Data sources unified", value: "6" },
      { label: "Profile accuracy", value: "97%" },
      { label: "Support resolution", value: "-45%" },
    ],
    challenge:
      "Bloom Retail had customer data siloed across Shopify, Klaviyo, Zendesk, and in-store POS — making personalized service impossible.",
    approach: [
      "Mapped all customer touchpoints and data sources",
      "Built unified customer profile in HubSpot",
      "Set up bi-directional sync between all platforms",
      "Created customer segmentation for targeted campaigns",
    ],
    solution:
      "A unified customer data platform that aggregates profiles from every channel, enabling personalized marketing, faster support, and accurate reporting.",
    stack: ["HubSpot", "Shopify", "Klaviyo", "Zendesk", "Make"],
    year: "2024",
  },
  {
    slug: "lead-capture-crm",
    title: "Lead Capture & Nurture CRM",
    category: "crm",
    client: "Horizon Properties",
    industry: "Real Estate",
    excerpt: "Pipedrive CRM with automated lead capture from website forms and social ads.",
    outcome: "+70% qualified leads",
    metrics: [
      { label: "Qualified leads", value: "+70%" },
      { label: "Response time", value: "<5 min" },
      { label: "Follow-up rate", value: "100%" },
    ],
    challenge:
      "Horizon Properties lost leads due to slow follow-up. Website inquiries and social ad leads were manually entered into spreadsheets with inconsistent follow-up.",
    approach: [
      "Set up Pipedrive CRM with custom lead stages",
      "Automated lead capture from website forms and Facebook ads",
      "Built instant notification and auto-assignment workflows",
      "Created nurture email sequences for unqualified leads",
    ],
    solution:
      "An automated lead capture and nurture system that ensures every inquiry is captured, assigned, and followed up within minutes — not days.",
    stack: ["Pipedrive", "Make", "Facebook Lead Ads", "Mailchimp", "WordPress"],
    year: "2025",
  },
];

export function getProjectsByCategory(category: WorkplaceCategory) {
  return projects.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject() {
  return projects.find((p) => p.featured && p.category === "ecommerce") ?? projects[0];
}
