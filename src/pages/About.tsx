import { Link } from "react-router-dom";
import { Target, Eye, Users, Award, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { motion } from "framer-motion";

import LogoMottoSection from "@/components/ui/LogoMottoSection";

const values = [
  { icon: Target, title: "Innovation First", description: "We stay ahead of the curve, constantly exploring emerging technologies to deliver cutting-edge solutions." },
  { icon: Users, title: "Client Partnership", description: "We believe in building lasting relationships, treating every client's success as our own." },
  { icon: Award, title: "Excellence", description: "Quality is non-negotiable. We deliver solutions that exceed expectations and stand the test of time." },
  { icon: Globe, title: "Global Perspective", description: "With teams across continents, we bring diverse insights and 24/7 capability to every project." },
];

const milestones = [
  { year: "2022", event: "Company Founded", description: "Started with a bold vision to help businesses visualize and build the future." },
  { year: "2023", event: "First Major Client", description: "Landed our first enterprise client, validating our innovative approach." },
  { year: "2024", event: "Team Expansion", description: "Grew to 15+ passionate tech experts across multiple disciplines." },
  { year: "2025", event: "AI-First Approach", description: "Pioneering generative AI solutions and intelligent automation for startups." },
];

const certifications = ["AWS Partner", "Google Cloud Partner", "Agile Certified"];

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block"
              >
                About Us
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="section-title mb-6"
              >
                A Startup Building{" "}
                <span className="gradient-text text-glow">Tomorrow's Tech</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-foreground/70 text-lg leading-relaxed mb-8"
              >
                SlythZ Labs is a fast-growing startup dedicated to
                helping businesses visualize and realize their digital future.
                With a passionate team of 15+ experts, we move fast and deliver
                innovative solutions that transform how companies operate.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                {certifications.map((cert) => (
                  <span key={cert} className="px-4 py-2 bg-card border border-border rounded-full text-sm">
                    {cert}
                  </span>
                ))}
              </motion.div>
            </div>

            <LogoMottoSection />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { icon: Target, title: "Our Mission", text: "To empower businesses worldwide with transformative technology solutions that drive innovation, efficiency, and sustainable growth. We combine cutting-edge expertise with a deep understanding of our clients' needs to deliver exceptional results." },
              { icon: Eye, title: "Our Vision", text: "To be the world's most trusted technology partner, known for pioneering solutions that shape the future of industries. We envision a world where every business, regardless of size, has access to transformative technology." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="service-card animated-border group"
              >
                <div className="icon-container mb-6">
                  <item.icon size={28} />
                </div>
                <h2 className="font-display text-2xl font-bold mb-4">{item.title}</h2>
                <p className="text-foreground/60 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <AnimatedSection variant="fade-up">
            <div className="text-center mb-16">
              <span className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block">Our Values</span>
              <h2 className="section-title">What Drives Us</h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <motion.div
                  className="icon-container mx-auto mb-6"
                >
                  <value.icon size={28} />
                </motion.div>
                <h3 className="font-display text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-foreground/60">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <AnimatedSection variant="fade-up">
            <div className="text-center mb-16">
              <span className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block">Our Journey</span>
              <h2 className="section-title">Milestones</h2>
            </div>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <motion.div
                    className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-12 h-12 md:w-16 md:h-16 bg-foreground rounded-full flex items-center justify-center font-display font-bold text-background text-xs md:text-base z-10"
                    whileInView={{ scale: [0, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    {milestone.year}
                  </motion.div>
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <h3 className="font-display text-xl font-bold mb-2">{milestone.event}</h3>
                    <p className="text-foreground/60">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: "50+", label: "Projects Delivered" },
              { num: "15+", label: "Tech Experts" },
              { num: "10+", label: "Countries Served" },
              { num: "2+", label: "Years Building" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="stat-number">{stat.num}</div>
                <p className="text-foreground/60 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6 text-center">
          <AnimatedSection variant="scale-up">
            <h2 className="section-title mb-6">Join Our Journey</h2>
            <p className="section-subtitle mx-auto mb-10">
              Whether you're looking for a technology partner or a career
              opportunity, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild className="btn-hero">
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-hero-outline">
                <Link to="/careers">View Careers</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default About;
