/**
 * Plain-data source of truth for what SLYTHZ LABS offers.
 *
 * Pure data (no React, no path aliases) so three things can share it without drifting:
 *  - the Services page,
 *  - the build-time SEO step (static HTML, sitemap, llms.txt, JSON-LD),
 *  - the tests.
 */

export type ServiceGroup = "ai" | "software" | "specialised";

export interface ServiceItem {
  id: string;
  group: ServiceGroup;
  title: string;
  description: string;
  details: string[];
}

export const SERVICE_GROUPS: Record<ServiceGroup, { title: string; blurb: string }> = {
  ai: {
    title: "AI engineering",
    blurb: "Our main focus: AI systems that do real work inside your business.",
  },
  software: {
    title: "Software services",
    blurb: "The web, mobile, cloud and enterprise software around your AI, or on its own.",
  },
  specialised: {
    title: "Specialised technology",
    blurb: "Security, research and emerging-technology work, taken on case by case.",
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml",
    group: "ai",
    title: "AI & Machine Learning",
    description:
      "Autonomous agents, LLM applications, voice AI and automation built around what your business already knows.",
    details: [
      "AI Agents & Workflow Automation",
      "LLM Applications & RAG Systems",
      "Voice AI & AI Call Center Agents",
      "Custom AI Model Development",
      "Natural Language Processing & Computer Vision",
      "Predictive Analytics & Recommendation Systems",
    ],
  },
  {
    id: "analytics",
    group: "ai",
    title: "Data Analytics",
    description: "Turn raw data into actionable insights with advanced analytics.",
    details: [
      "Business Intelligence Dashboards",
      "Data Warehousing",
      "Real-time Analytics",
      "ETL Pipelines",
      "Data Visualization",
      "Custom Reporting Solutions",
    ],
  },
  {
    id: "web-dev",
    group: "software",
    title: "Web Development",
    description: "Build scalable, high-performance web applications with modern technologies.",
    details: [
      "React & Next.js Development",
      "Progressive Web Apps (PWA)",
      "E-commerce Platforms",
      "Content Management Systems",
      "API Development & Integration",
      "Performance Optimization",
    ],
  },
  {
    id: "mobile-dev",
    group: "software",
    title: "Mobile Development",
    description: "Create native and cross-platform mobile experiences that users love.",
    details: [
      "iOS & Android Native Apps",
      "React Native Development",
      "Flutter Applications",
      "Mobile Backend Services",
      "App Store Optimization",
      "Push Notifications & Analytics",
    ],
  },
  {
    id: "cloud",
    group: "software",
    title: "Cloud Solutions",
    description: "Migrate, optimize, and scale your infrastructure with cloud expertise.",
    details: [
      "AWS, Azure & GCP Services",
      "Cloud Migration Strategy",
      "Serverless Architecture",
      "DevOps & CI/CD Pipelines",
      "Infrastructure as Code",
      "Cost Optimization",
    ],
  },
  {
    id: "erp",
    group: "software",
    title: "ERP & CRM Solutions",
    description: "Streamline operations with custom enterprise resource planning systems.",
    details: [
      "Custom ERP Development",
      "Salesforce Integration",
      "SAP Implementation",
      "Odoo Customization",
      "Process Automation",
      "Legacy System Migration",
    ],
  },
  {
    id: "security",
    group: "specialised",
    title: "Cybersecurity",
    description: "Protect your digital assets with comprehensive security solutions.",
    details: [
      "Security Audits & Assessments",
      "Penetration Testing",
      "Compliance Solutions (GDPR, HIPAA)",
      "Identity & Access Management",
      "Security Monitoring",
      "Incident Response",
    ],
  },
  {
    id: "blockchain",
    group: "specialised",
    title: "Blockchain Development",
    description: "Build decentralized applications and smart contract solutions.",
    details: [
      "Smart Contract Development",
      "DeFi Applications",
      "NFT Marketplaces",
      "Supply Chain Solutions",
      "Cryptocurrency Wallets",
      "Blockchain Consulting",
    ],
  },
  {
    id: "rnd",
    group: "specialised",
    title: "R&D Solutions",
    description:
      "Accelerate innovation with research partnerships, from concept validation to breakthrough prototyping.",
    details: [
      "Technology Feasibility Studies",
      "Proof of Concept Development",
      "Research Paper Implementation",
      "Innovation Lab Setup",
      "Patent Strategy & Filing",
      "Academic-Industry Collaboration",
    ],
  },
  {
    id: "quantum",
    group: "specialised",
    title: "Quantum Technology",
    description:
      "Pioneer the next frontier with quantum computing, cryptography, and simulation solutions.",
    details: [
      "Quantum Algorithm Development",
      "Quantum-Safe Cryptography",
      "Quantum Machine Learning",
      "Quantum Simulation & Modeling",
      "Hybrid Classical-Quantum Systems",
      "Quantum Error Correction",
    ],
  },
];

export interface Office {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
}

/** Mirrors the offices shown on the Contact page. */
export const OFFICES: Office[] = [
  {
    city: "Dhaka",
    country: "Bangladesh",
    address: "98, Sukrabad, Dhanmondi Dhaka 1207",
    phone: "+880 1405-314238",
    email: "slythz@outlook.com",
  },
  {
    city: "Darwin",
    country: "Australia",
    address: "Rapid Creek, Northern Territory 0810",
    phone: "+61 456 733 897",
    email: "au@slythz.com",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Shown on the Services page and repeated as FAQPage structured data. Every
 * answer only restates what the site already says, so nothing here is a new claim.
 */
export const FAQ: FaqItem[] = [
  {
    question: "What does SLYTHZ LABS do?",
    answer:
      "SLYTHZ LABS is an AI-focused technology company. We mainly build AI systems: autonomous agents, LLM applications and RAG systems, voice AI and call-center agents, and intelligent workflow automation. We also provide software services such as web and mobile development, cloud solutions, ERP and CRM systems, and data analytics.",
  },
  {
    question: "Do you only build AI, or other software too?",
    answer:
      "AI is our main focus, but we also take on software projects that are not AI: web applications, mobile apps, cloud and DevOps work, and custom ERP or CRM systems.",
  },
  {
    question: "What is a voice AI agent or AI call center?",
    answer:
      "A real-time voice agent answers phone calls, talks with the caller, and hands your team a summary of each call. It is built around your own processes and information.",
  },
  {
    question: "What are RAG systems and AI agents?",
    answer:
      "A RAG system lets an AI assistant answer from your own documents and data instead of guessing. An AI agent goes further and carries out steps in your tools and workflows. Both work from what your business already knows.",
  },
  {
    question: "How do we start a project with SLYTHZ LABS?",
    answer:
      "Send us your requirements through the contact page or by email. We discuss what you need and shape it into a tailored technology roadmap.",
  },
  {
    question: "Where is SLYTHZ LABS based?",
    answer:
      "We have offices in Dhaka, Bangladesh and in Darwin, Northern Territory, Australia.",
  },
];
