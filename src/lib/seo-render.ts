/**
 * Pure build-time renderers (no file or network access) so they can be unit tested.
 * `scripts/seo-plugin.ts` feeds them the built index.html and writes the results.
 */
import {
  ROUTES,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildJsonLd,
  indexableRoutes,
  serviceGroupOrder,
  type RouteSeo,
} from "./seo";
import { FAQ, OFFICES, SERVICES, SERVICE_GROUPS } from "./site-content";

const escapeHtml = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** JSON inside a <script> tag must not be able to close it. */
const jsonForScript = (value: unknown): string => JSON.stringify(value).replace(/</g, "\\u003c");

/** Replace one existing tag, and fail the build loudly if the template no longer has it. */
const replaceOnce = (html: string, pattern: RegExp, replacement: string, label: string): string => {
  if (!pattern.test(html)) {
    throw new Error(`SEO build: could not find ${label} in index.html`);
  }
  return html.replace(pattern, () => replacement);
};

const metaPattern = (attr: "name" | "property", key: string): RegExp =>
  new RegExp(`<meta\\s+${attr}="${key}"[\\s\\S]*?/>`);

const setMeta = (html: string, attr: "name" | "property", key: string, content: string): string =>
  replaceOnce(html, metaPattern(attr, key), `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`, `<meta ${attr}="${key}">`);

const NAV_LINKS: Array<[string, string]> = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/industries", "Industries"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/careers", "Careers"],
];

/** Readable, link-rich HTML that stands in for the app until React mounts and replaces it. */
const staticBody = (route: RouteSeo): string => {
  const parts: string[] = [];

  parts.push(
    `<nav aria-label="Main">${NAV_LINKS.map(([p, label]) => `<a href="${p}">${label}</a>`).join(" ")}</nav>`,
  );
  parts.push(`<main><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.summary)}</p>`);

  if (route.path === "/" || route.path === "/services") {
    for (const group of serviceGroupOrder) {
      const items = SERVICES.filter((s) => s.group === group);
      parts.push(`<h2>${escapeHtml(SERVICE_GROUPS[group].title)}</h2><ul>`);
      for (const s of items) {
        parts.push(
          `<li><a href="/services#${s.id}">${escapeHtml(s.title)}</a>: ${escapeHtml(s.description)}` +
            (route.path === "/services" ? ` (${s.details.map(escapeHtml).join("; ")})` : "") +
            `</li>`,
        );
      }
      parts.push(`</ul>`);
    }
  }

  if (route.path === "/services") {
    parts.push(`<h2>Frequently asked questions</h2>`);
    for (const f of FAQ) {
      parts.push(`<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`);
    }
  }

  if (route.path === "/contact" || route.path === "/about") {
    parts.push(`<h2>Offices</h2><ul>`);
    for (const o of OFFICES) {
      parts.push(`<li>${escapeHtml(o.city)}, ${escapeHtml(o.country)}: ${escapeHtml(o.address)}. Email ${escapeHtml(o.email)}</li>`);
    }
    parts.push(`</ul>`);
  }

  parts.push(`</main>`);
  return parts.join("");
};

// Visually hidden but still in the document: the same content visitors get once the app loads.
const STATIC_WRAPPER_STYLE =
  "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";

export const renderRouteHtml = (template: string, route: RouteSeo): string => {
  const url = absoluteUrl(route.path);
  let html = template;

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`, "<title>");
  html = setMeta(html, "name", "title", route.title);
  html = setMeta(html, "name", "description", route.description);
  html = setMeta(html, "name", "robots", route.index ? "index, follow, max-image-preview:large" : "noindex, nofollow");
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:title", route.title);
  html = setMeta(html, "property", "og:description", route.description);
  html = setMeta(html, "property", "twitter:url", url);
  html = setMeta(html, "property", "twitter:title", route.title);
  html = setMeta(html, "property", "twitter:description", route.description);
  html = replaceOnce(
    html,
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${url}" />`,
    'rel="canonical"',
  );

  const ld = buildJsonLd(route)
    .map((block) => `<script type="application/ld+json" data-page-ld>${jsonForScript(block)}</script>`)
    .join("\n  ");
  if (ld) html = replaceOnce(html, /<\/head>/, `  ${ld}\n</head>`, "</head>");

  html = replaceOnce(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"><div id="seo-static" style="${STATIC_WRAPPER_STYLE}">${staticBody(route)}</div></div>`,
    '<div id="root">',
  );

  return html;
};

export const renderSitemap = (lastmod: string): string => {
  const urls = indexableRoutes()
    .map(
      (r) =>
        `  <url><loc>${absoluteUrl(r.path)}</loc><lastmod>${lastmod}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

/** https://llmstxt.org: a plain-markdown map of the site for AI assistants. */
export const renderLlmsTxt = (): string => {
  const lines: string[] = [];
  lines.push(`# ${SITE_NAME}`, "");
  lines.push(
    `> ${SITE_NAME} is an AI-focused technology company. We mainly build AI agents, LLM applications and RAG systems, voice AI and call-center agents, and intelligent automation. We also provide software services: web, mobile, cloud, ERP and CRM, and data analytics. Offices in Dhaka, Bangladesh and Darwin, Australia.`,
    "",
  );

  lines.push("## Pages", "");
  for (const r of indexableRoutes().filter((x) => x.priority >= 0.6)) {
    lines.push(`- [${r.label}](${absoluteUrl(r.path)}): ${r.description}`);
  }
  lines.push("");

  lines.push("## Services", "");
  for (const group of serviceGroupOrder) {
    lines.push(`### ${SERVICE_GROUPS[group].title}`, "");
    for (const s of SERVICES.filter((x) => x.group === group)) {
      lines.push(`- [${s.title}](${SITE_URL}/services#${s.id}): ${s.description}`);
    }
    lines.push("");
  }

  lines.push("## Frequently asked questions", "");
  for (const f of FAQ) {
    lines.push(`**${f.question}** ${f.answer}`, "");
  }

  lines.push("## Contact", "");
  lines.push(`- Contact page: ${SITE_URL}/contact`);
  for (const o of OFFICES) {
    lines.push(`- ${o.city}, ${o.country}: ${o.address}. Email: ${o.email}`);
  }
  lines.push("");

  return lines.join("\n");
};

/** Paths that need a static HTML file (everything the app serves, indexable or not). */
export const prerenderRoutes = (): RouteSeo[] => ROUTES;
