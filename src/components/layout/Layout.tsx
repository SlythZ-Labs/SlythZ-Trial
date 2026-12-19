import { Suspense } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ChatBot from "@/components/ui/ChatBot";
import PageTransition from "@/components/ui/PageTransition";

/**
 * Persistent site shell, mounted once for every public route, so the header, footer
 * and chatbot keep their state while only the page (the route outlet) changes.
 *
 * Every public page wears the dark "ref-theme" palette (see index.css), which
 * overrides the colour tokens for everything inside this wrapper, including the
 * header, footer and chatbot.
 */
const Layout = () => {
  // `useOutlet` returns an element that already carries its own route context.
  const outlet = useOutlet();
  const isHome = useLocation().pathname === "/";

  return (
    <div className="ref-theme ref-home flex min-h-screen flex-col overflow-x-clip bg-background text-foreground selection:bg-[#FF4500] selection:text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <div className="relative z-10 flex flex-1 flex-col">
        <Header />
        <main id="main" className="relative isolate flex-1">
          {!isHome && <div aria-hidden="true" className="sky-haze pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]" />}
          {/* A page that is still loading keeps the header in place and reserves a full screen, so the footer never flashes up and then jumps */}
          <PageTransition>
            <Suspense fallback={<div className="min-h-[100svh]" aria-hidden="true" />}>{outlet}</Suspense>
          </PageTransition>
        </main>
        <Footer />
      </div>
      <ChatBot />
    </div>
  );
};

export default Layout;
