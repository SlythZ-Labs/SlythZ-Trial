import { useEffect } from "react";

/**
 * Marks the current page as `noindex` while it is mounted.
 *
 * Firebase Hosting serves the SPA shell with HTTP 200 for every URL, so the
 * server can't return a real 404. Pages that should not be indexed (404 page,
 * admin) ask crawlers to skip them instead.
 */
export const useNoIndex = () => {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!meta) return;
    const previous = meta.getAttribute("content");
    meta.setAttribute("content", "noindex, nofollow");
    return () => {
      if (previous !== null) meta.setAttribute("content", previous);
    };
  }, []);
};
