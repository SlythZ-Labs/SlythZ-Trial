import { useLocation } from "react-router-dom";
import { ReactNode, Suspense, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Scroll to `#hash` (waiting for the element to exist, e.g. while a lazy page
 * chunk is still loading) or to the top when there is no hash.
 */
const scrollToHash = (hash: string, tries = 0) => {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* keep raw id */
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (tries < 60) {
    window.setTimeout(() => scrollToHash(hash, tries + 1), 50);
  }
};

const PageFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]" role="status" aria-label="Loading page">
    <Loader2 className="w-8 h-8 animate-spin text-foreground/40" />
  </div>
);

/** Renders the current route. No transition effects: just scroll handling and a loading fallback. */
const PageTransition = ({ children }: PageTransitionProps) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    scrollToHash(hash);
  }, [pathname, hash]);

  return (
    <div className="w-full flex-grow flex flex-col min-h-[calc(100vh-100px)] relative">
      <Suspense fallback={<PageFallback />}>
        {/* a very short fade when the route changes (opacity only) */}
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.28, ease: "easeOut" }} className="flex flex-1 flex-col">
          {children}
        </motion.div>
      </Suspense>
    </div>
  );
};

export default PageTransition;
