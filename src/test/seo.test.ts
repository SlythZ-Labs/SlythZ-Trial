import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { ROUTES, buildJsonLd, getRouteSeo, indexableRoutes, normalizePath } from "@/lib/seo";
import { renderLlmsTxt, renderRouteHtml, renderSitemap } from "@/lib/seo-render";
import { FAQ, SERVICES } from "@/lib/site-content";

const TEMPLATE = `<!DOCTYPE html><html><head>
  <title>Old</title>
  <meta name="title" content="Old" />
  <meta name="description"
    content="Old" />
  <meta name="robots" content="index, follow" />
  <meta property="og:url" content="x" />
  <meta property="og:title" content="x" />
  <meta property="og:description" content="x" />
  <meta property="twitter:url" content="x" />
  <meta property="twitter:title" content="x" />
  <meta property="twitter:description" content="x" />
  <link rel="canonical" href="https://slythz.com/" />
</head><body><div id="root"></div></body></html>`;

describe("route SEO table", () => {
  it("has unique titles and descriptions", () => {
    const titles = ROUTES.map((r) => r.title);
    const descs = ROUTES.map((r) => r.description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descs).size).toBe(descs.length);
  });

  it("keeps indexable titles and descriptions within search-result limits", () => {
    for (const r of indexableRoutes()) {
      expect(r.title.length, r.path).toBeLessThanOrEqual(65);
      expect(r.description.length, r.path).toBeLessThanOrEqual(165);
    }
  });

  it("does not index working pages and treats unknown URLs as noindex", () => {
    expect(getRouteSeo("/admin").index).toBe(false);
    expect(getRouteSeo("/apply").index).toBe(false);
    expect(getRouteSeo("/does-not-exist").index).toBe(false);
  });

  it("normalises trailing slashes, queries and hashes", () => {
    expect(normalizePath("/services/")).toBe("/services");
    expect(normalizePath("/services?x=1#ai-ml")).toBe("/services");
    expect(normalizePath("")).toBe("/");
  });
});

describe("renderRouteHtml", () => {
  it("writes the page's own head and a readable body", () => {
    const html = renderRouteHtml(TEMPLATE, getRouteSeo("/services"));
    expect(html).toContain("<title>AI &amp; Software Development Services | SLYTHZ LABS</title>");
    expect(html).toContain('<link rel="canonical" href="https://slythz.com/services" />');
    expect(html).toContain('<meta name="robots" content="index, follow, max-image-preview:large" />');
    expect(html).toContain("<h1>AI Engineering and Software That Drive Growth</h1>");
    expect(renderRouteHtml(TEMPLATE, getRouteSeo("/contact"))).toContain("<h1>Let&quot;s".replace("&quot;","'")+" Build the Future Together</h1>");
    expect(html).toContain("Frequently asked questions");
    expect(html).not.toContain("Old");
  });

  it("emits parseable JSON-LD that cannot close its own script tag", () => {
    const html = renderRouteHtml(TEMPLATE, getRouteSeo("/services"));
    const blocks = [...html.matchAll(/<script type="application\/ld\+json" data-page-ld>([\s\S]*?)<\/script>/g)].map(
      (m) => JSON.parse(m[1]),
    );
    const types = blocks.map((b) => b["@type"]);
    expect(types).toEqual(expect.arrayContaining(["CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"]));
    const faq = blocks.find((b) => b["@type"] === "FAQPage");
    expect(faq.mainEntity).toHaveLength(FAQ.length);
  });

  it("marks working pages noindex and gives them no structured data", () => {
    const html = renderRouteHtml(TEMPLATE, getRouteSeo("/admin"));
    expect(html).toContain('content="noindex, nofollow"');
    expect(html).not.toContain("application/ld+json");
    expect(buildJsonLd(getRouteSeo("/admin"))).toEqual([]);
  });

  it("fails loudly when the template loses a tag it must rewrite", () => {
    expect(() => renderRouteHtml(TEMPLATE.replace(/<link[^>]*canonical[^>]*>/, ""), getRouteSeo("/"))).toThrow(
      /canonical/,
    );
  });
});

describe("sitemap and llms.txt", () => {
  it("lists every indexable route once and no working pages", () => {
    const xml = renderSitemap("2026-12-14");
    expect(xml.match(/<loc>/g)).toHaveLength(indexableRoutes().length);
    expect(xml).toContain("<loc>https://slythz.com/</loc>");
    expect(xml).not.toContain("/admin");
    expect(xml).not.toContain("/apply");
  });

  it("describes the company as AI-first with software services, and lists every service", () => {
    const txt = renderLlmsTxt();
    expect(txt.startsWith("# SLYTHZ LABS")).toBe(true);
    expect(txt).toContain("software services");
    for (const s of SERVICES) expect(txt).toContain(s.title);
  });
});

describe("hosting and crawler config", () => {
  const root = resolve(__dirname, "../..");
  const firebase = JSON.parse(readFileSync(resolve(root, "firebase.json"), "utf8")).hosting;
  const robots = readFileSync(resolve(root, "public/robots.txt"), "utf8");

  it("serves real 404s: no catch-all rewrite now that every route is a static file", () => {
    expect(firebase.rewrites).toBeUndefined();
    expect(firebase.cleanUrls).toBe(true);
    expect(firebase.trailingSlash).toBe(false);
  });

  it("has no Industries page; the old URL redirects permanently to Services", () => {
    expect(ROUTES.some((r) => r.path === "/industries")).toBe(false);
    expect(firebase.redirects).toContainEqual({ source: "/industries", destination: "/services", type: 301 });
    expect(renderSitemap("2026-12-14")).not.toContain("/industries");
  });

  it("does not restate the AI-crawler policy that Cloudflare manages on the live domain", () => {
    expect(robots).toMatch(/User-agent: \*\s+Allow: \//);
    expect(robots).toContain("Sitemap: https://slythz.com/sitemap.xml");
    for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended"]) expect(robots).not.toContain(bot);
  });

  it("does not hotlink third-party fonts or images (CSP and first paint)", () => {
    const html = readFileSync(resolve(root, "index.html"), "utf8");
    expect(html).not.toContain("fonts.googleapis.com");
    expect(JSON.stringify(firebase.headers)).not.toContain("fonts.googleapis.com");
  });
});
