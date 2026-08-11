import type { WorkplaceCategory } from "./site";

export interface FAQ {
  question: string;
  answer: string;
}

export const faqsByCategory: Record<WorkplaceCategory, FAQ[]> = {
  ecommerce: [
    {
      question: "What ecommerce platforms do you work with?",
      answer:
        "We specialize in Shopify, Shopify Plus, and WooCommerce. We also build headless commerce solutions with Next.js and custom backends when your project requires more flexibility.",
    },
    {
      question: "How long does an ecommerce project take?",
      answer:
        "A standard storefront build takes 4–8 weeks. Complex projects with custom features, marketplace functionality, or migrations may take 10–16 weeks. We provide a detailed timeline during discovery.",
    },
    {
      question: "Do you handle ecommerce migrations?",
      answer:
        "Yes. We migrate stores from WooCommerce, Magento, BigCommerce, and custom platforms to Shopify or headless architectures — including product data, customer accounts, and order history.",
    },
    {
      question: "Can you optimize an existing store?",
      answer:
        "Absolutely. We offer UX audits, checkout optimization, speed improvements, and conversion rate optimization for existing ecommerce stores without full rebuilds.",
    },
    {
      question: "Do you provide ongoing support?",
      answer:
        "Yes. We offer monthly support retainers covering updates, performance monitoring, feature additions, and technical maintenance.",
    },
  ],
  automation: [
    {
      question: "What automation tools do you use?",
      answer:
        "We work with Make (Integromat), Zapier, and n8n for workflow automation, plus custom API integrations and scripts for complex requirements that off-the-shelf tools can't handle.",
    },
    {
      question: "What processes can be automated?",
      answer:
        "Common automations include order processing, inventory sync, client onboarding, email sequences, data entry, report generation, and cross-platform notifications. If it's repetitive, it can likely be automated.",
    },
    {
      question: "How much time can automation save?",
      answer:
        "Most clients save 10–20 hours per week after automation implementation. We measure time savings during discovery and set clear ROI targets before building.",
    },
    {
      question: "Will automations break if a platform updates?",
      answer:
        "We build automations with error handling, monitoring alerts, and fallback workflows. We also offer maintenance retainers to keep automations running smoothly as platforms evolve.",
    },
    {
      question: "Can you automate across multiple platforms?",
      answer:
        "Yes. Cross-platform automation is our specialty — connecting ecommerce, CRM, email, shipping, accounting, and project management tools into unified workflows.",
    },
  ],
  crm: [
    {
      question: "Which CRM platforms do you implement?",
      answer:
        "We primarily work with HubSpot, Pipedrive, and Salesforce. For smaller teams, we also set up Notion and Airtable as lightweight CRM alternatives.",
    },
    {
      question: "Can you integrate CRM with our ecommerce store?",
      answer:
        "Yes. We connect CRM systems with Shopify, WooCommerce, and other platforms so customer data, purchase history, and engagement signals flow automatically into your pipeline.",
    },
    {
      question: "How do you handle existing customer data?",
      answer:
        "We audit your current data sources, clean and deduplicate records, then migrate everything into your new CRM with proper field mapping and segmentation.",
    },
    {
      question: "Do you set up automated lead scoring?",
      answer:
        "Yes. We configure lead scoring based on engagement signals — email opens, website visits, form submissions, and purchase behavior — so your sales team focuses on the hottest leads.",
    },
    {
      question: "What does CRM training include?",
      answer:
        "Every CRM project includes team training, documentation, and a 30-day support period. We ensure your team is confident using the system before handoff.",
    },
  ],
};
