import type { PointerEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, AudioLines, Bot, Cpu, Workflow, type LucideIcon } from "lucide-react";
import Reveal from "@/components/home/Reveal";

const cards: { n: string; to: string; icon: LucideIcon; title: [string, string]; text: string; tone: "orange" | "dark" }[] = [
  { n: "01", to: "/services#ai-ml", icon: Bot, title: ["AI Agents", "& Systems"], text: "Autonomous agents, intelligent assistants and RAG systems that work from what your business already knows.", tone: "orange" },
  { n: "02", to: "/services#erp", icon: Workflow, title: ["Workflow", "Automation"], text: "Intelligent workflows, API integrations and process automation that connect your operations end to end.", tone: "dark" },
  { n: "03", to: "/services#ai-ml", icon: AudioLines, title: ["Voice AI", "& Calling"], text: "Real-time voice agents and an AI call center that answers every call and hands your team a summary.", tone: "dark" },
  { n: "04", to: "/services#web-dev", icon: Cpu, title: ["Custom AI", "Engineering"], text: "LLM applications, data intelligence and bespoke software, integrated into your enterprise systems.", tone: "orange" },
];

/** Moves the card's soft highlight to the pointer (mouse only; see .card-glow in index.css). */
const trackPointer = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Card = ({ c, delay }: { c: (typeof cards)[number]; delay: number }) => {
  const orange = c.tone === "orange";
  return (
    <Reveal delay={delay}>
      <Link
        to={c.to}
        onPointerMove={trackPointer}
        className={`card-glow ${orange ? "card-glow-light" : ""} group relative flex aspect-[4/5] flex-col justify-between rounded-3xl p-8 shadow-2xl transition-all duration-500 md:p-12 ${
          orange
            ? "bg-[#FF4500] hover:shadow-[0_20px_50px_rgba(255,69,0,0.3)]"
            : "border border-border bg-card hover:border-[#FF4500]/50"
        }`}
        aria-label={`${c.title.join(" ")}: learn more`}
      >
        <div className="flex items-start justify-between">
          <span
            className={`grid h-12 w-12 place-items-center rounded-full transition-transform duration-500 ${
              orange ? "bg-black/10 group-hover:rotate-45" : "bg-foreground/5 group-hover:scale-110"
            }`}
          >
            <c.icon size={24} className={orange ? "text-black" : "text-foreground"} aria-hidden="true" />
          </span>
          <span className={`rounded-full border px-3 py-1 text-sm font-medium ${orange ? "border-black/20 text-black" : "border-border text-foreground/60"}`}>{c.n}</span>
        </div>

        <div>
          <h3 className={`mb-4 font-serif text-4xl leading-none tracking-tight md:text-5xl ${orange ? "text-black" : "text-foreground"}`}>
            {c.title[0]} <br />
            {c.title[1]}
          </h3>
          <p className={`text-lg leading-snug ${orange ? "text-black/75" : "text-muted-foreground"}`}>{c.text}</p>
        </div>

        <div className={`mt-8 flex h-px w-full items-center ${orange ? "bg-black/10" : "bg-foreground/10"}`}>
          <ArrowRight size={16} className={`ml-auto -translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 ${orange ? "text-black" : "text-foreground"}`} aria-hidden="true" />
        </div>
      </Link>
    </Reveal>
  );
};

/**
 * Four capability cards in two columns that drift in opposite directions as you
 * scroll (5% of the scroll distance), the right column starting lower, like the
 * two parallax cards of the design this follows.
 */
const HomeCards = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const down = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.05));
  const up = useTransform(scrollY, (v) => (reduce ? 0 : v * -0.05));

  return (
    <section id="works" className="relative overflow-hidden py-40">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <Reveal className="mb-24 md:mb-32">
          <h2 className="text-center font-serif text-5xl md:text-7xl">
            Build your <br />
            <span className="italic">intelligent future</span>
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          <motion.div style={{ y: down }} className="flex flex-col gap-8">
            <Card c={cards[0]} delay={0} />
            <Card c={cards[2]} delay={0} />
          </motion.div>
          <motion.div style={{ y: up }} className="flex flex-col gap-8 md:mt-24">
            <Card c={cards[1]} delay={150} />
            <Card c={cards[3]} delay={150} />
          </motion.div>
        </div>
      </div>

      {/* background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 opacity-[0.12] dark:opacity-10"
        style={{ backgroundImage: "radial-gradient(circle, hsl(var(--foreground) / 0.45) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />
    </section>
  );
};

export default HomeCards;
