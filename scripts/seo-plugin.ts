import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { renderLlmsTxt, renderRouteHtml, renderSitemap, prerenderRoutes } from "../src/lib/seo-render";

/**
 * After the normal build, writes for every route a copy of index.html with that page's
 * own <title>, meta, canonical, JSON-LD and a readable static body, plus sitemap.xml and
 * llms.txt. The app still boots from the same bundle and replaces the static body.
 *
 * Firebase Hosting (cleanUrls on) serves dist/services.html at /services, and static
 * files win over the catch-all rewrite to index.html.
 */
export default function seoPlugin(): Plugin {
  let outDir = "dist";
  let root = process.cwd();

  return {
    name: "slythz-seo",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
      root = config.root;
    },
    closeBundle() {
      const dist = path.resolve(root, outDir);
      const indexPath = path.join(dist, "index.html");
      const template = fs.readFileSync(indexPath, "utf8");

      for (const route of prerenderRoutes()) {
        const html = renderRouteHtml(template, route);
        const file = route.path === "/" ? indexPath : path.join(dist, `${route.path.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }

      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(path.join(dist, "sitemap.xml"), renderSitemap(today));
      fs.writeFileSync(path.join(dist, "llms.txt"), renderLlmsTxt());
    },
  };
}
