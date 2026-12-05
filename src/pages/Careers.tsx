import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { Briefcase, MapPin, Clock, ArrowRight, Rocket, Heart, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";
import { getJobs, type Job } from "@/lib/jobs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const perks = [
  { icon: Rocket, title: "Growth Opportunities", description: "Rapid career advancement in a fast-growing startup environment." },
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health insurance and wellness programs for you and your family." },
  { icon: Zap, title: "Cutting-Edge Tech", description: "Work with the latest technologies including AI, blockchain, and cloud." },
  { icon: Globe, title: "Remote-First Culture", description: "Work from anywhere in the world with flexible hours and async collaboration." },
];

const Careers = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const loadJobs = useCallback(() => {
    setLoading(true);
    setLoadError(false);
    getJobs()
      .then(setJobs)
      .catch((err) => {
        console.error("Failed to load jobs:", err);
        setLoadError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block"
            >
              Careers
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title mb-6"
            >
              Build the Future{" "}
              <span className="gradient-text text-glow">With Us</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-subtitle"
            >
              Join a passionate team of innovators shaping the future of technology.
              We're always looking for talented people who share our vision.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block">Why SlythZ</span>
              <h2 className="section-title">Why You'll Love Working Here</h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <motion.div
                  className="icon-container mx-auto mb-6"
                >
                  <perk.icon size={28} />
                </motion.div>
                <h3 className="font-display text-xl font-bold mb-3">{perk.title}</h3>
                <p className="text-foreground/60">{perk.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block">Open Positions</span>
              <h2 className="section-title">Current Openings</h2>
            </div>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto space-y-4">
            {/* Loading skeletons */}
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={`skel-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="service-card flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex-1 space-y-3">
                    <div className="h-6 w-56 bg-foreground/10 rounded-lg animate-pulse" />
                    <div className="flex gap-4">
                      <div className="h-4 w-24 bg-foreground/[0.07] rounded animate-pulse" />
                      <div className="h-4 w-28 bg-foreground/[0.07] rounded animate-pulse" />
                      <div className="h-4 w-20 bg-foreground/[0.07] rounded animate-pulse" />
                    </div>
                  </div>
                  <div className="h-9 w-28 bg-foreground/10 rounded-md animate-pulse" />
                </motion.div>
              ))}

            {/* Load error */}
            {!loading && loadError && (
              <div role="alert" className="text-center py-16">
                <h3 className="font-display text-xl font-bold mb-2">We couldn&apos;t load the openings</h3>
                <p className="text-foreground/50 mb-6">Please check your connection and try again.</p>
                <Button onClick={loadJobs} variant="outline" className="btn-hero-outline">
                  Try again
                </Button>
              </div>
            )}

            {/* Empty state */}
            {!loading && !loadError && jobs.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-foreground/5 flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-foreground/30" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">No Openings Right Now</h3>
                <p className="text-foreground/50 max-w-sm mx-auto">
                  We don't have any open positions at the moment, but feel free to submit your resume below — we'll reach out when something fits.
                </p>
              </motion.div>
            )}

            {/* Job cards */}
            {!loading &&
              jobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="service-card flex flex-col gap-4"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-foreground/60 mb-2">
                        <span className="flex items-center gap-1">
                          <Briefcase size={14} /> {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} /> {job.type}
                        </span>
                      </div>
                    </div>
                    <Button asChild size="sm" variant="outline" className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background whitespace-nowrap shrink-0 mt-2 md:mt-0">
                      <Link to={`/apply?position=${encodeURIComponent(job.title)}`}>
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  <Accordion type="multiple" className="w-full border-t border-foreground/10 mt-2">
                    <AccordionItem value="description" className="border-b border-foreground/5 last:border-none">
                      <AccordionTrigger className="text-sm py-3 hover:no-underline text-foreground/70 hover:text-foreground">
                        Job Description
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="text-foreground/80 whitespace-pre-wrap text-[15px] leading-relaxed pb-4">
                          {job.description || "No description provided."}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="requirements" className="border-b border-foreground/5 last:border-none">
                      <AccordionTrigger className="text-sm py-3 hover:no-underline text-foreground/70 hover:text-foreground">
                        Requirements
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="text-foreground/80 whitespace-pre-wrap text-[15px] leading-relaxed pb-4">
                          {job.requirements || "No specific requirements listed."}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="benefits" className="border-b border-foreground/5 last:border-none">
                      <AccordionTrigger className="text-sm py-3 hover:no-underline text-foreground/70 hover:text-foreground">
                        Benefits
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="text-foreground/80 whitespace-pre-wrap text-[15px] leading-relaxed pb-4">
                          {job.benefits || "No specific benefits listed."}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Logo Motto */}
      <LogoMottoSection />

      {/* CTA */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection variant="scale-up">
            <h2 className="section-title mb-6">Don't See Your Role?</h2>
            <p className="section-subtitle mx-auto mb-10">
              We're always looking for exceptional talent. Send us your resume
              and we'll reach out when the right opportunity comes along.
            </p>
            <Button asChild className="btn-hero">
              <Link to="/apply">
                Submit Your Resume
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Careers;
