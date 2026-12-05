import type { FaqCategory, FaqEntry } from "@/types/faq";

const content: readonly [string, FaqCategory, string, string, boolean?][] = [
  [
    "cost",
    "Pricing",
    "How much does a website cost?",
    "The quote depends on the pages, design, integrations and content required. The proposal identifies costs and any separately billed items.",
    true,
  ],
  [
    "timeline",
    "General",
    "How long does website development take?",
    "The timeline depends on scope, content readiness and review cycles. The proposal outlines estimated milestones.",
    true,
  ],
  [
    "requirements",
    "General",
    "What information is required to start a project?",
    "Share your business goals, audience, required pages or features, existing branding and any launch constraints.",
    true,
  ],
  [
    "mobile",
    "Development",
    "Will my website be mobile-friendly?",
    "Responsive layouts are part of the proposed website scope. Key pages and flows are checked across screen sizes.",
    true,
  ],
  [
    "redesign",
    "Development",
    "Can you redesign an existing website?",
    "Yes. Discovery covers current content, features and any URLs or integrations that need to carry over.",
  ],
  [
    "commerce",
    "Development",
    "Can you build an e-commerce website?",
    "E-commerce is scoped separately around the catalog, checkout, payment provider and operational requirements.",
  ],
  [
    "animation",
    "Creative Animations",
    "Do you create animated and interactive 3D websites?",
    "Motion and 3D can be scoped when they support the experience. Device capabilities, performance and a reduced-motion alternative inform the implementation.",
    true,
  ],
  [
    "hosting",
    "Hosting and Deployment",
    "Do you provide domain and hosting?",
    "Deployment assistance can be scoped in the proposal. Hosting, domains and third-party services are billed separately unless the proposal specifies otherwise.",
    true,
  ],
  [
    "revisions",
    "Pricing",
    "How many revisions are included?",
    "The proposal defines the revision rounds, what they cover, and how requests beyond the agreed scope are handled.",
    true,
  ],
  [
    "payment",
    "Pricing",
    "What are the payment terms?",
    "The written proposal states the payment schedule and applicable terms before work begins.",
  ],
  [
    "handover",
    "Support",
    "Will I receive access to my website and source code?",
    "The proposal specifies which accounts, assets and code are handed over, along with any third-party licensing terms.",
  ],
  [
    "support",
    "Support",
    "Do you provide post-launch support?",
    "The proposal identifies any handover or support included and how ongoing maintenance can be quoted separately.",
    true,
  ],
  [
    "changes",
    "Support",
    "Can I request additional features later?",
    "Additional features can be reviewed and quoted based on their scope and how they affect the existing site.",
  ],
  [
    "start",
    "General",
    "How do I start a project?",
    "Prepare a short brief with your goals, audience and required features. Review the service and pricing pages to identify a suitable scope.",
  ],
];
export const faqEntries: readonly FaqEntry[] = content.map(
  ([id, category, question, answer, featured], order) => ({
    id,
    category,
    question,
    answer,
    featured,
    order,
    publication: "published",
  }),
);
export const publishedFaq = faqEntries
  .filter((entry) => entry.publication === "published")
  .sort((a, b) => a.order - b.order);
