import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import SectionLink from "@/components/layout/SectionLink";
import Reveal from "@/components/home/Reveal";
import handLeft640 from "@/assets/hands/hand-left-640.webp";
import handLeft1200 from "@/assets/hands/hand-left-1200.webp";
import handRight640 from "@/assets/hands/hand-right-640.webp";
import handRight1200 from "@/assets/hands/hand-right-1200.webp";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/** One headline line that rises out of a mask (plays on load, so it never waits for a scroll). */
const Line = ({ children, delay, reduce, className = "" }: { children: React.ReactNode; delay: number; reduce: boolean; className?: string }) => (
  <span className={`block overflow-hidden pb-[0.12em] ${className}`}>
    <motion.span className="block" initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.span>
  </span>
);

/** Local time in Dhaka, updated every 30 seconds (the small clock under the button). */
const useDhakaTime = () => {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return t;
};

/**
 * Dark hero: an atmosphere of orange and rose light, a centred serif headline with
 * an italic second line, one ghost button and a clock. As you scroll the text
 * slides down slower than the page and fades. Two hands float in from the corners (shown in full colour):
 * one reaching from the upper left, one receiving at the lower right.
 */
const HomeHero = () => {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], reduce ? [0, 0] : [0, 400]);
  const opacity = useTransform(scrollY, [0, 600], reduce ? [1, 1] : [1, 0]);
  const time = useDhakaTime();

  // the hands drift a few pixels against the mouse, for depth (mouse only, never with reduced motion)
  const px = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const leftX = useTransform(px, (v) => v * -16);
  const leftY = useTransform(py, (v) => v * -10);
  const rightX = useTransform(px, (v) => v * 22);
  const rightY = useTransform(py, (v) => v * 14);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="home" ref={ref} onPointerMove={onMove} className="relative flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-background pb-[max(4rem,env(safe-area-inset-bottom))] pt-[max(7rem,calc(env(safe-area-inset-top)+6rem))] sm:pb-20 [@media(max-height:540px)]:pb-8 [@media(max-height:540px)]:pt-[4.5rem]">
      {/* atmosphere: orange and rose light on the dark theme, a soft peach glow on the light one, both fading into the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        <div
          className="absolute inset-0 hidden opacity-90 dark:block"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 12% 0%, rgba(255,69,0,0.32), transparent 62%)," +
              "radial-gradient(ellipse 45% 40% at 88% 92%, rgba(255,110,90,0.22), transparent 65%)," +
              "radial-gradient(ellipse 35% 30% at 55% 40%, rgba(255,224,224,0.06), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 12% 0%, rgba(255,69,0,0.16), transparent 62%)," +
              "radial-gradient(ellipse 45% 40% at 88% 92%, rgba(255,140,110,0.20), transparent 65%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* the two floating hands, from the design this follows (self-hosted WebP, two sizes each) */}
      <div className="pointer-events-none absolute -left-[7%] top-[4.5rem] z-10 w-[58vw] max-w-[1000px] animate-float-left opacity-95 sm:top-[5rem] sm:w-[46vw] md:-left-[4%] md:top-[3.5rem] md:w-[44vw] lg:w-[38vw] xl:w-[41vw] [@media(max-height:540px)]:top-[3.5rem] [@media(max-height:540px)]:w-[30vw] [@media(max-height:540px)]:opacity-70" aria-hidden="true">
        <motion.div style={{ x: leftX, y: leftY }}>
          <img
            src={handLeft1200}
            srcSet={`${handLeft640} 640w, ${handLeft1200} 1200w`}
            sizes="(min-width: 1280px) 41vw, (min-width: 1024px) 38vw, (min-width: 768px) 44vw, 58vw"
            alt=""
            width={1200}
            height={1029}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </motion.div>
      </div>
      <div className="pointer-events-none absolute -right-[8%] bottom-0 z-10 w-[70vw] max-w-[900px] animate-float-right opacity-95 sm:w-[46vw] md:-right-[3%] md:bottom-[-2%] md:w-[41vw] lg:w-[35vw] xl:w-[38vw] [@media(max-height:540px)]:w-[27vw] [@media(max-height:540px)]:opacity-70" aria-hidden="true">
        <motion.div style={{ x: rightX, y: rightY }}>
          <img
            src={handRight1200}
            srcSet={`${handRight640} 640w, ${handRight1200} 1200w`}
            sizes="(min-width: 1280px) 38vw, (min-width: 1024px) 35vw, (min-width: 768px) 41vw, 70vw"
            alt=""
            width={1200}
            height={780}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </motion.div>
      </div>

      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1280px] flex-col items-center justify-center px-5 text-center sm:px-6 2xl:max-w-[1800px]">
        <motion.div style={{ y, opacity }} className="mx-auto max-w-4xl 2xl:max-w-6xl">
          <h1
            className="mb-4 font-serif font-medium leading-[1.08] tracking-tight text-foreground dark:text-[#ffe0e0] hero-glow [text-wrap:balance] sm:mb-6 [@media(max-height:540px)]:mb-3"
            style={{ fontSize: "clamp(2.1rem, min(5vw + 1rem, 8.5vh + 0.4rem), 8.5rem)" }}
          >
            <Line delay={0.1} reduce={reduce}>Know and Visualize</Line>
            <Line delay={0.28} reduce={reduce} className="font-light italic">the future.</Line>
          </h1>

          <Reveal delay={200}>
            <p className="mx-auto mb-9 max-w-[34ch] font-light leading-relaxed tracking-wide text-foreground/80 dark:text-[#ffe0e0]/90 hero-glow [text-wrap:pretty] sm:mb-12 sm:max-w-[44ch] 2xl:max-w-[52ch] [@media(max-height:540px)]:mb-5 [@media(max-height:540px)]:max-w-[60ch]" style={{ fontSize: "clamp(0.95rem, 0.35vw + 0.85rem, 1.4rem)" }}>
              We build intelligent AI systems, autonomous agents, and digital solutions that transform how businesses operate.
            </p>
          </Reveal>

          <Reveal delay={400} className="flex flex-col items-center gap-6">
            <SectionLink
              to="/#expertise"
              className="group relative inline-flex min-h-[44px] items-center rounded-full border border-foreground/20 bg-foreground/5 px-7 text-xs uppercase tracking-widest text-foreground/80 backdrop-blur-sm transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground md:text-sm"
            >
              <span className="absolute inset-0 rounded-full bg-[#FF4500]/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50" aria-hidden="true" />
              <span className="relative">Explore the capabilities</span>
            </SectionLink>

            <div className="mt-5 flex items-center gap-4 font-mono [@media(max-height:400px)]:hidden sm:mt-6 [@media(max-height:540px)]:mt-3 text-[11px] uppercase tracking-widest text-foreground/50 md:text-xs">
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4500] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
                </span>
                {time}
              </span>
              <span className="h-3 w-px bg-foreground/20" />
              <span>Dhaka, BD</span>
            </div>
          </Reveal>
        </motion.div>

      </div>
    </section>
  );
};

export default HomeHero;
