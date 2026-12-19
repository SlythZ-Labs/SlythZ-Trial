import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
  Brain, Globe, Smartphone, Cloud, BarChart3, Shield, Database, Cpu, ArrowRight, CheckCircle2, Microscope, Atom, ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";
import { FAQ, SERVICES, SERVICE_GROUPS } from "@/lib/site-content";

// Icons are the only React-specific part of a service; everything else lives in site-content.ts
// so the static SEO pages, llms.txt and this page always say the same thing.
const ICONS: Record<string, LucideIcon> = {
  "ai-ml": Brain,
  analytics: BarChart3,
  "web-dev": Globe,
  "mobile-dev": Smartphone,
  cloud: Cloud,
  erp: Database,
  security: Shield,
  blockchain: Cpu,
  rnd: Microscope,
  quantum: Atom,
};

const Services = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 1, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-foreground/70 font-semibold uppercase tracking-wider text-sm mb-4 block"
            >
              Our Services
            </motion.span>
            <motion.h1
              initial={{ opacity: 1, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title mb-6"
            >
              AI Engineering and Software That{" "}
              <span className="gradient-text text-glow">Drive Growth</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 1, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-subtitle"
            >
              We focus mainly on AI: agents, LLM applications, voice AI and automation.
              We also build and run the software around it: web, mobile, cloud and
              enterprise systems.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {SERVICES.map((service, index) => {
              const Icon = ICONS[service.id] ?? Brain;
              const startsGroup = index === 0 || SERVICES[index - 1].group !== service.group;
              const group = SERVICE_GROUPS[service.group];
              return (
                <Fragment key={service.id}>
                  {startsGroup && (
                    <div className={index === 0 ? "" : "pt-8"}>
                      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground/70">
                        {group.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-foreground/60">{group.blurb}</p>
                      <div className="mt-6 h-px bg-border" />
                    </div>
                  )}
                  <motion.div
                    id={service.id}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="grid md:grid-cols-2 gap-12 items-center scroll-mt-28"
                  >
                    <div className={index % 2 === 1 ? "md:order-2" : ""}>
                      <motion.div
                        className="icon-container mb-6"
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Icon size={32} />
                      </motion.div>
                      <h3 className="font-display text-3xl font-bold mb-4">{service.title}</h3>
                      <p className="text-foreground/60 text-lg mb-6 leading-relaxed">{service.description}</p>
                      <Button asChild className="btn-hero">
                        <Link to="/contact">
                          Get Started
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                    </div>

                    <div className={`glass-card ${index % 2 === 1 ? "md:order-1" : ""}`}>
                      <h4 className="font-display font-semibold text-lg mb-4">What We Offer</h4>
                      <ul className="space-y-3">
                        {service.details.map((detail, i) => (
                          <motion.li
                            key={detail}
                            className="flex items-start gap-3"
                            initial={{ opacity: 0, x: -15 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: i * 0.06 }}
                          >
                            <CheckCircle2 className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
                            <span className="text-foreground/60">{detail}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ: the same questions are published as FAQPage structured data */}
      <section className="py-20" aria-labelledby="faq-heading">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-heading" className="section-title mb-10">Frequently asked questions</h2>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <details key={item.question} className="group rounded-xl border border-border bg-card/50 p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown className="h-5 w-5 flex-shrink-0 text-foreground/50 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-foreground/60">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logo Motto */}
      <LogoMottoSection />

      {/* CTA Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection variant="scale-up">
            <h2 className="section-title mb-6">Need a Custom Solution?</h2>
            <p className="section-subtitle mx-auto mb-10">
              Every business is unique. Let's discuss your specific requirements
              and create a tailored technology roadmap.
            </p>
            <Button asChild className="btn-hero">
              <Link to="/contact">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Services;
