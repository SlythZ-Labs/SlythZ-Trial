import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SectionLink from "@/components/layout/SectionLink";
import Reveal from "@/components/home/Reveal";

const glow = { textShadow: "0 0 12px rgba(255,255,255,0.71)" };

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
 * slides down slower than the page and fades. Two hands float in from the corners:
 * one reaching from the upper left, one receiving at the lower right.
 */
const HomeHero = () => {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], reduce ? [0, 0] : [0, 400]);
  const opacity = useTransform(scrollY, [0, 600], reduce ? [1, 1] : [1, 0]);
  const time = useDhakaTime();

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] pb-20 pt-32">
      {/* atmosphere: orange light from the top left, rose light from the lower right, fading into the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 12% 0%, rgba(255,69,0,0.32), transparent 62%)," +
              "radial-gradient(ellipse 45% 40% at 88% 92%, rgba(255,110,90,0.22), transparent 65%)," +
              "radial-gradient(ellipse 35% 30% at 55% 40%, rgba(255,224,224,0.06), transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505]" />
      </div>

      {/* the two floating hands, from the design this follows (hosted on its CDN) */}
      <div className="pointer-events-none absolute -left-[10%] top-[-10%] z-10 w-[50vw] max-w-[800px] animate-float-left opacity-80 mix-blend-hard-light md:-left-[5%] md:top-[-15%] md:w-[40vw]" aria-hidden="true">
        <img
          src="https://framerusercontent.com/images/KNhiA5A2ykNYqNkj04Hk6BVg5A.png?width=1540&height=1320"
          alt=""
          width={1540}
          height={1320}
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </div>
      <div className="pointer-events-none absolute -right-[10%] bottom-[-10%] z-10 w-[45vw] max-w-[700px] animate-float-right opacity-80 mix-blend-hard-light md:-right-[5%] md:bottom-[-5%] md:w-[35vw]" aria-hidden="true">
        <img
          src="https://framerusercontent.com/images/X89VFCABCEjjZ4oLGa3PjbOmsA.png?width=1542&height=1002"
          alt=""
          width={1542}
          height={1002}
          decoding="async"
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1280px] flex-col items-center justify-center px-6 text-center">
        <motion.div style={{ y, opacity }} className="mx-auto max-w-4xl">
          <Reveal>
            <h1 className="mb-6 font-serif text-5xl font-medium leading-[1.1] tracking-tight text-[#ffe0e0] md:text-7xl" style={glow}>
              Know and Visualize <br />
              <span className="font-light italic">the future.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mb-14 max-w-lg text-base font-light leading-relaxed tracking-wide text-[#ffe0e0]/90 md:text-lg" style={glow}>
              We build intelligent AI systems, autonomous agents, and digital solutions that transform how businesses operate.
            </p>
          </Reveal>

          <Reveal delay={400} className="flex flex-col items-center gap-6">
            <SectionLink
              to="/#expertise"
              className="group relative inline-flex min-h-[44px] items-center rounded-full border border-white/20 bg-white/5 px-7 text-xs uppercase tracking-widest text-white/80 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:text-white md:text-sm"
            >
              <span className="absolute inset-0 rounded-full bg-[#FF4500]/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50" aria-hidden="true" />
              <span className="relative">Explore the capabilities</span>
            </SectionLink>

            <div className="mt-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest text-white/50 md:text-xs">
              <span>{time}</span>
              <span className="h-3 w-px bg-white/20" />
              <span>Dhaka, BD</span>
            </div>
          </Reveal>
        </motion.div>

      </div>
    </section>
  );
};

export default HomeHero;
