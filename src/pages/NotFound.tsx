import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useNoIndex } from "@/hooks/useNoIndex";

const NotFound = () => {
  useNoIndex();
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="ref-theme ref-home relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center text-foreground">
      <div aria-hidden="true" className="sky-haze pointer-events-none absolute inset-x-0 top-0 h-[640px]" />
      <Link to="/" className="absolute left-1/2 top-8 -translate-x-1/2 font-serif text-2xl font-bold tracking-tighter">
        SlythZ Labs.
      </Link>
      <main className="relative z-10">
        <h1 className="font-serif text-[clamp(7rem,24vw,16rem)] font-medium leading-none tracking-tight text-[#FF4500]">404</h1>
        <h2 className="mt-2 font-serif text-3xl italic md:text-4xl">This page drifted off.</h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-foreground px-7 text-sm font-medium text-background transition-transform hover:scale-105">
            Go home
          </Link>
          <button onClick={() => window.history.back()} className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-foreground/20 px-7 text-sm text-foreground/80 transition-colors hover:bg-foreground/10">
            Go back
          </button>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
