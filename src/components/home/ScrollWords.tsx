import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const Word = ({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) => {
  const start = (i / n) * 0.75;
  const opacity = useTransform(progress, [start, start + 0.18], [0.3, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
};

/** A paragraph whose words brighten one after another as it scrolls up the screen. */
const ScrollWords = ({ text, className = "" }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 55%"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
        ))}
      </span>
    </p>
  );
};

export default ScrollWords;
