import type { WorkplaceCategory } from "./site";

export interface Service {
  category: WorkplaceCategory;
  title: string;
  description: string;
  deliverables: string[];
  idealFor: string[];
}

export const services: Service[] = [
  {
    category: "ecommerce",
    title: "Ecommerce Development",
    description:
      "Custom online stores built for conversion, performance, and scale. From Shopify and WooCommerce builds to headless commerce architectures.",
    deliverables: [
      "Custom storefront design & development",
      "Checkout optimization & payment integration",
      "Product catalog & inventory management",
      "Mobile-first responsive design",
      "SEO & Core Web Vitals optimization",
      "Third-party app integrations",
    ],
    idealFor: [
      "D2C brands launching online",
      "Retailers migrating to ecommerce",
      "Businesses needing checkout optimization",
      "Multi-vendor marketplace builds",
    ],
  },
  {
    category: "automation",
    title: "Business Automation",
    description:
      "Workflow automation that eliminates manual tasks, reduces errors, and frees your team to focus on growth.",
    deliverables: [
      "Order & fulfillment automation",
      "Inventory sync across channels",
      "Email & notification workflows",
      "Client onboarding automation",
      "Cross-platform API integrations",
      "Error monitoring & alert systems",
    ],
    idealFor: [
      "Teams spending hours on manual processes",
      "Multi-channel sellers needing sync",
      "Agencies scaling client onboarding",
      "Businesses with repetitive workflows",
    ],
  },
  {
    category: "crm",
    title: "CRM Implementation",
    description:
      "Customer relationship systems that organize leads, automate follow-ups, and give your team complete pipeline visibility.",
    deliverables: [
      "CRM setup & configuration",
      "Lead capture & scoring automation",
      "Pipeline & deal stage management",
      "Customer data unification",
      "Sales dashboards & reporting",
      "Integration with existing tools",
    ],
    idealFor: [
      "Sales teams losing leads to slow follow-up",
      "Businesses with scattered customer data",
      "Companies scaling their sales process",
      "Teams needing pipeline visibility",
    ],
  },
];
