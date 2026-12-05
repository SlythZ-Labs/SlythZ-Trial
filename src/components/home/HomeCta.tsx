import { Link } from "react-router-dom";
import Reveal from "@/components/home/Reveal";

/** The closing call to action: the one question the page exists to ask. */
const HomeCta = () => (
  <section id="start" className="relative overflow-hidden py-32 text-center md:py-40">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ background: "radial-gradient(ellipse 60% 55% at 50% 100%, rgba(255,69,0,0.22), transparent 65%)" }}
    />
    <div className="relative mx-auto max-w-3xl px-6">
      <Reveal>
        <h2 className="font-serif text-5xl leading-[1.05] md:text-7xl">
          Let&apos;s build <br />
          <span className="italic font-light">what&apos;s next.</span>
        </h2>
      </Reveal>
      <Reveal delay={150}>
        <p className="mx-auto mt-8 max-w-lg text-lg font-light leading-relaxed text-foreground/80">
          Have an idea, a challenge, or an opportunity to explore? Let&apos;s turn it into something intelligent.
        </p>
      </Reveal>
      <Reveal delay={300} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          to="/contact"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-all duration-300 hover:scale-105 hover:bg-foreground/85"
        >
          Start a Project
        </Link>
        <a
          href="mailto:slythz@outlook.com"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-foreground/20 px-8 text-sm text-foreground/80 transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground"
        >
          slythz@outlook.com
        </a>
      </Reveal>
    </div>
  </section>
);

export default HomeCta;
