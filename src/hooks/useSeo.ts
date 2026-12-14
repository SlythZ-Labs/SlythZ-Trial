import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { absoluteUrl, buildJsonLd, getRouteSeo } from "@/lib/seo";

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Keeps <title>, description, canonical, robots, social tags and page JSON-LD in step with
 * the current route as visitors navigate. Crawlers get the same values from the static
 * HTML written at build time (scripts/seo-plugin.ts).
 */
export const useSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = getRouteSeo(pathname);
    const url = absoluteUrl(route.path);

    document.title = route.title;
    setMeta("name", "title", route.title);
    setMeta("name", "description", route.description);
    setMeta("name", "robots", route.index ? "index, follow, max-image-preview:large" : "noindex, nofollow");
    setMeta("property", "og:url", url);
    setMeta("property", "og:title", route.title);
    setMeta("property", "og:description", route.description);
    setMeta("property", "twitter:url", url);
    setMeta("property", "twitter:title", route.title);
    setMeta("property", "twitter:description", route.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    document.head.querySelectorAll("script[data-page-ld]").forEach((el) => el.remove());
    for (const block of buildJsonLd(route)) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.pageLd = "";
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
    }
  }, [pathname]);
};
