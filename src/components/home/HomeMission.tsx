import Reveal from "@/components/home/Reveal";

const keywords = ["AI AGENTS", "VOICE AI", "AUTOMATION", "LLM & RAG"];

/** A short statement of what SlythZ does, then four capability words in the place of a logo grid. */
const HomeMission = () => (
  <section id="expertise" className="relative py-32">
    <div className="mx-auto max-w-[1280px] px-6">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="mb-12 font-serif text-3xl leading-tight text-white/90 md:text-5xl lg:text-6xl">
          We engineer intelligence around how your business really works.
        </h2>
        <p className="text-xl font-light leading-relaxed text-gray-500 md:text-2xl">
          Artificial intelligence, software engineering and thoughtful design, working as one team to solve real problems.
        </p>
      </Reveal>

      <div className="mt-32 grid grid-cols-2 items-center justify-items-center gap-8 opacity-40 grayscale transition-all duration-500 hover:opacity-70 md:grid-cols-4">
        {keywords.map((k, i) => (
          <Reveal key={k} delay={i * 100} className="text-xl font-bold tracking-widest">
            {k}
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default HomeMission;
