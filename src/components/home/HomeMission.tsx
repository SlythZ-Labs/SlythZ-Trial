import Reveal from "@/components/home/Reveal";
import ScrollWords from "@/components/home/ScrollWords";
import SectionLink from "@/components/layout/SectionLink";

const keywords = ["AI AGENTS", "VOICE AI", "AUTOMATION", "LLM & RAG"];

/** A short statement of what SlythZ does, then four capability words (each links to the cards) in the place of a logo grid. */
const HomeMission = () => (
  <section id="expertise" className="relative py-32">
    <div className="mx-auto max-w-[1280px] px-6">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="mb-12 font-serif text-3xl leading-tight text-foreground/90 md:text-5xl lg:text-6xl">
          We engineer intelligence around how your business really works.
        </h2>
        <ScrollWords
          className="text-xl font-light leading-relaxed text-muted-foreground md:text-2xl"
          text="Artificial intelligence, software engineering and thoughtful design, working as one team to solve real problems."
        />
      </Reveal>

      <ul className="mt-32 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-2 md:grid-cols-4">
        {keywords.map((k, i) => (
          <Reveal as="li" key={k} delay={i * 100}>
            <SectionLink
              to="/#works"
              className="inline-flex min-h-[44px] items-center px-2 text-xl font-bold tracking-widest text-foreground/65 transition-colors duration-300 hover:text-foreground"
            >
              {k}
            </SectionLink>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default HomeMission;
