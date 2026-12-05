import { ReactNode } from "react";
import { motion } from "framer-motion";

interface LegalSection {
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const LegalPage = ({ title, updated, intro, sections }: LegalPageProps) => (
  <section className="pt-32 pb-20">
    <div className="container mx-auto px-4 sm:px-6">
      <motion.div
        className="max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="section-title mb-3">{title}</h1>
        <p className="text-foreground/50 text-sm mb-6">Last updated: {updated}</p>
        <p className="section-subtitle mb-10">{intro}</p>

        <div className="space-y-8">
          {sections.map((s, i) => (
            <section key={s.title} aria-labelledby={`legal-${i}`}>
              <h2 id={`legal-${i}`} className="font-display text-xl font-bold mb-3">
                {i + 1}. {s.title}
              </h2>
              <div className="text-foreground/70 leading-relaxed space-y-3">{s.body}</div>
            </section>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default LegalPage;
