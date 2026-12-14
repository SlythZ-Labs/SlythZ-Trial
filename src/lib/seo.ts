/**
 * Per-page SEO: the single table every consumer reads.
 *  - `useSeo` (runtime) keeps <title>, meta, canonical and JSON-LD right while visitors navigate.
 *  - `scripts/seo-plugin.ts` (build) writes one static HTML file per route plus sitemap.xml
 *    and llms.txt, so crawlers and AI fetchers that do not run JavaScript still get real content.
 *
 * Pure TypeScript with no React or path aliases so the build script can import it.
 */
import { FAQ, OFFICES, SERVICES, SERVICE_GROUPS, type ServiceGroup } from "./site-content";

export const SITE_URL = "https://slythz.com";
export const SITE_NAME = "SLYTHZ LABS";

export type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export interface RouteSeo {
  path: string;
  /** Short name for breadcrumbs and link lists. */
  label: string;
  title: string;
  description: string;
  /** The page's one visible H1, repeated in the static HTML shell. */
  h1: string;
  /** One or two plain sentences for the static shell and llms.txt. */
  summary: string;
  pageType: PageType;
  /** Sitemap priority; only used when `index` is true. */
  priority: number;
  index: boolean;
}

export const ROUTES: RouteSeo[] = [
  {
    path: "/",
    label: "Home",
    title: "SLYTHZ LABS | AI Engineering & Custom Software Development",
    description:
      "SLYTHZ LABS builds AI agents, LLM apps, voice AI and automation, plus custom web, mobile, cloud and ERP software. Teams in Dhaka and Darwin.",
    h1: "Know and Visualize the Future",
    summary:
      "SLYTHZ LABS is an AI-focused technology company. We mainly build AI agents, LLM applications, voice AI and intelligent automation, and we also provide custom software: web, mobile, cloud and ERP.",
    pageType: "WebPage",
    priority: 1.0,
    index: true,
  },
  {
    path: "/services",
    label: "Services",
    title: "AI & Software Development Services | SLYTHZ LABS",
    description:
      "AI agents, RAG, voice AI and automation first, plus web, mobile, cloud, ERP and data services. See what SLYTHZ LABS builds and how to start.",
    h1: "AI Engineering and Software That Drive Growth",
    summary:
      "We focus mainly on AI: agents, LLM applications, voice AI and automation. We also build and run the software around it: web, mobile, cloud and enterprise systems.",
    pageType: "CollectionPage",
    priority: 0.9,
    index: true,
  },
  {
    path: "/industries",
    label: "Industries",
    title: "Industries We Serve | SLYTHZ LABS",
    description:
      "AI and software solutions for fintech, e-commerce, healthcare, education, telecom, startups and more. Explore the sectors SLYTHZ LABS works in.",
    h1: "Deep Expertise Across Diverse Sectors",
    summary:
      "SLYTHZ LABS applies AI and software engineering across fintech and banking, e-commerce and retail, healthcare, education, telecommunications, startups, automotive, real estate and R&D.",
    pageType: "CollectionPage",
    priority: 0.7,
    index: true,
  },
  {
    path: "/about",
    label: "About",
    title: "About SLYTHZ LABS | AI-Focused Technology Company",
    description:
      "SLYTHZ LABS is an AI-focused technology company with offices in Dhaka and Darwin. Read our mission, vision and values.",
    h1: "A Startup Building Tomorrow's Tech",
    summary:
      "SLYTHZ LABS helps businesses visualize and build the future with AI and software. Our mission, vision and values, and the offices in Dhaka, Bangladesh and Darwin, Australia.",
    pageType: "AboutPage",
    priority: 0.7,
    index: true,
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact SLYTHZ LABS | Start a Project",
    description:
      "Tell us about your AI or software project. Reach SLYTHZ LABS in Dhaka, Bangladesh or Darwin, Australia by form, email or phone.",
    h1: "Let's Build the Future Together",
    summary:
      "Tell us what you want to build. Reach SLYTHZ LABS through the contact form, by email, or at our offices in Dhaka, Bangladesh and Darwin, Australia.",
    pageType: "ContactPage",
    priority: 0.8,
    index: true,
  },
  {
    path: "/careers",
    label: "Careers",
    title: "Careers at SLYTHZ LABS | Join Our Team",
    description:
      "Explore careers at SLYTHZ LABS and apply to join our AI engineering and software team.",
    h1: "Build the Future With Us",
    summary:
      "Join the SLYTHZ LABS team. See current openings in AI engineering and software and apply online.",
    pageType: "CollectionPage",
    priority: 0.6,
    index: true,
  },
  {
    path: "/privacy",
    label: "Privacy Policy",
    title: "Privacy Policy | SLYTHZ LABS",
    description: "How SLYTHZ LABS collects, uses and protects personal information.",
    h1: "Privacy Policy",
    summary: "How SLYTHZ LABS collects, uses and protects personal information.",
    pageType: "WebPage",
    priority: 0.2,
    index: true,
  },
  {
    path: "/terms",
    label: "Terms of Use",
    title: "Terms of Use | SLYTHZ LABS",
    description: "The terms that apply when you use the SLYTHZ LABS website and services.",
    h1: "Terms of Use",
    summary: "The terms that apply when you use the SLYTHZ LABS website and services.",
    pageType: "WebPage",
    priority: 0.2,
    index: true,
  },
  // Working pages: reachable, but not worth indexing.
  {
    path: "/apply",
    label: "Apply",
    title: "Apply | SLYTHZ LABS",
    description: "Apply for a role at SLYTHZ LABS.",
    h1: "Join the SlythZ Team",
    summary: "Apply for a role at SLYTHZ LABS.",
    pageType: "WebPage",
    priority: 0,
    index: false,
  },
  {
    path: "/admin",
    label: "Admin",
    title: "Admin | SLYTHZ LABS",
    description: "SLYTHZ LABS admin.",
    h1: "Admin Portal",
    summary: "SLYTHZ LABS admin.",
    pageType: "WebPage",
    priority: 0,
    index: false,
  },
  {
    path: "/admin/login",
    label: "Admin Login",
    title: "Admin Login | SLYTHZ LABS",
    description: "SLYTHZ LABS admin login.",
    h1: "Admin Portal",
    summary: "SLYTHZ LABS admin login.",
    pageType: "WebPage",
    priority: 0,
    index: false,
  },
];

/** Used for any URL that is not in the table (the 404 page): never indexed. */
export const NOT_FOUND_SEO: RouteSeo = {
  path: "/404",
  label: "Page not found",
  title: "Page not found | SLYTHZ LABS",
  description: "This page does not exist.",
  h1: "Page not found",
  summary: "This page does not exist.",
  pageType: "WebPage",
  priority: 0,
  index: false,
};

export const normalizePath = (pathname: string): string => {
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
};

export const getRouteSeo = (pathname: string): RouteSeo =>
  ROUTES.find((r) => r.path === normalizePath(pathname)) ?? NOT_FOUND_SEO;

export const absoluteUrl = (path: string): string => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export const indexableRoutes = (): RouteSeo[] => ROUTES.filter((r) => r.index);

type JsonLd = Record<string, unknown>;

const breadcrumb = (route: RouteSeo): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement:
    route.path === "/"
      ? [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }]
      : [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: route.label, item: absoluteUrl(route.path) },
        ],
});

const organizationRef = { "@id": `${SITE_URL}/#organization` };

/** Page-level structured data. The Organization and WebSite blocks live once in index.html. */
export const buildJsonLd = (route: RouteSeo): JsonLd[] => {
  if (!route.index) return [];

  const page: JsonLd = {
    "@context": "https://schema.org",
    "@type": route.pageType,
    "@id": `${absoluteUrl(route.path)}#webpage`,
    url: absoluteUrl(route.path),
    name: route.title,
    description: route.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: organizationRef,
    inLanguage: "en",
  };

  const blocks: JsonLd[] = [page, breadcrumb(route)];

  if (route.path === "/services") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "SLYTHZ LABS services",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${absoluteUrl("/services")}#${s.id}`,
          provider: organizationRef,
          serviceType: SERVICE_GROUPS[s.group].title,
        },
      })),
    });
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  if (route.path === "/contact") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      location: OFFICES.map((o) => ({
        "@type": "Place",
        name: `${SITE_NAME} ${o.city}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: o.address,
          addressLocality: o.city,
          addressCountry: o.country,
        },
      })),
    });
  }

  return blocks;
};

export const serviceGroupOrder: ServiceGroup[] = ["ai", "software", "specialised"];
