export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Heritagedesigns transformed our online store. Conversion jumped 42% in the first month, and the new checkout flow alone saved us thousands in abandoned carts.",
    author: "Amara Okonkwo",
    role: "CEO",
    company: "Maison Élégance",
    rating: 5,
  },
  {
    quote:
      "The automation Olaniyi built saves our team 15 hours every week. Orders process themselves now — we focus on growth instead of manual data entry.",
    author: "James Mitchell",
    role: "Operations Director",
    company: "SwiftShip Logistics",
    rating: 5,
  },
  {
    quote:
      "Our CRM went from chaos to clarity. Lead conversion is up 55% and our sales team finally has the visibility they needed. Exceptional work.",
    author: "Sarah Chen",
    role: "VP of Sales",
    company: "Vertex Solutions",
    rating: 5,
  },
  {
    quote:
      "Professional, detail-oriented, and genuinely invested in our success. Heritagedesigns doesn't just build — they think about how systems connect.",
    author: "David Okafor",
    role: "Founder",
    company: "Craft Collective",
    rating: 5,
  },
  {
    quote:
      "From ecommerce to automation to CRM — having one partner who understands the full picture made all the difference for our digital transformation.",
    author: "Lisa Park",
    role: "Marketing Director",
    company: "Bloom Retail Group",
    rating: 5,
  },
];
