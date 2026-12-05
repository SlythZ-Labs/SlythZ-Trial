import { Link } from "react-router-dom";
import {
  Building2, ShoppingCart, Stethoscope, GraduationCap, Radio, Rocket, Car, Home, ArrowRight, Microscope, Atom,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";

const industries = [
  { id: "fintech", icon: Building2, title: "Fintech & Banking", description: "We build secure, scalable financial technology solutions that transform how businesses and consumers interact with money.", solutions: ["Digital Payment Platforms", "Mobile Banking Applications", "Blockchain & Cryptocurrency", "Lending & Credit Systems", "Regulatory Compliance Tools", "Fraud Detection Systems"], stats: { projects: "50+", clients: "25+", years: "8+" } },
  { id: "ecommerce", icon: ShoppingCart, title: "E-commerce & Retail", description: "Transform your retail business with omnichannel commerce platforms that deliver seamless customer experiences.", solutions: ["Custom E-commerce Platforms", "Inventory Management", "POS Integration", "Marketplace Development", "Personalization Engines", "Order Management Systems"], stats: { projects: "80+", clients: "40+", years: "10+" } },
  { id: "healthcare", icon: Stethoscope, title: "Healthcare & Pharma", description: "HIPAA-compliant solutions that improve patient outcomes and streamline healthcare operations.", solutions: ["Telehealth Platforms", "Electronic Health Records", "Patient Engagement Apps", "Clinical Trial Management", "Healthcare Analytics", "IoT Medical Devices"], stats: { projects: "35+", clients: "20+", years: "7+" } },
  { id: "edtech", icon: GraduationCap, title: "Education Technology", description: "Innovative learning platforms that engage students and empower educators with powerful tools.", solutions: ["Learning Management Systems", "Virtual Classroom Solutions", "Assessment Platforms", "Student Information Systems", "Educational Games & AR/VR", "Proctoring Solutions"], stats: { projects: "45+", clients: "30+", years: "6+" } },
  { id: "telecom", icon: Radio, title: "Telecommunications", description: "High-performance applications built to handle millions of users with zero downtime.", solutions: ["Network Management Systems", "Customer Self-Service Portals", "Billing & Revenue Systems", "IoT Connectivity Platforms", "5G Application Development", "CDN & Streaming Solutions"], stats: { projects: "25+", clients: "15+", years: "9+" } },
  { id: "startups", icon: Rocket, title: "Startups & Innovation", description: "From MVP to scale-up, we help startups build products that disrupt markets and attract investment.", solutions: ["MVP Development (8-12 weeks)", "Product Strategy & Roadmapping", "Technical Due Diligence", "Scalability Planning", "CTO as a Service", "Rapid Prototyping"], stats: { projects: "100+", clients: "60+", years: "5+" } },
  { id: "automotive", icon: Car, title: "Automotive", description: "Connected car solutions and digital experiences for the modern automotive industry.", solutions: ["Connected Vehicle Platforms", "Fleet Management Systems", "EV Charging Networks", "Dealer Management Software", "Autonomous Driving AI", "In-Car Entertainment"], stats: { projects: "20+", clients: "10+", years: "4+" } },
  { id: "realestate", icon: Home, title: "Real Estate", description: "Digital transformation solutions for property management and real estate operations.", solutions: ["Property Management Platforms", "Virtual Property Tours", "CRM for Real Estate", "Smart Building IoT", "Tenant Portals", "Market Analytics Tools"], stats: { projects: "30+", clients: "18+", years: "6+" } },
  { id: "rnd", icon: Microscope, title: "R&D Labs", description: "We partner with research institutions and enterprises to turn cutting-edge research into market-ready products.", solutions: ["Innovation Accelerators", "Applied Research Programs", "Technology Transfer Services", "Lab-to-Market Pipelines", "Research Data Platforms", "IP Portfolio Management"], stats: { projects: "40+", clients: "22+", years: "5+" } },
  { id: "quantum", icon: Atom, title: "Quantum Computing", description: "Pioneering quantum solutions for optimization, cryptography, and scientific simulation at the edge of possibility.", solutions: ["Quantum Optimization Engines", "Post-Quantum Cryptography", "Quantum Chemistry Simulation", "Financial Quantum Modeling", "Drug Discovery Acceleration", "Quantum Network Infrastructure"], stats: { projects: "15+", clients: "8+", years: "3+" } },
];

const Industries = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block"
            >
              Industries
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title mb-6"
            >
              Deep Expertise Across{" "}
              <span className="gradient-text text-glow">Diverse Sectors</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-subtitle"
            >
              Our domain knowledge enables us to deliver solutions that truly
              understand your industry's unique challenges and opportunities.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.id}
                id={industry.id}
                initial={{ opacity: 0, y: 50, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (index % 2) * 0.15 }}
                className="service-card animated-border group"
              >
                <div className="flex items-start gap-6 mb-6">
                  <motion.div
                    className="icon-container flex-shrink-0"
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <industry.icon size={28} />
                  </motion.div>
                  <div>
                    <h2 className="font-display text-2xl font-bold mb-2">{industry.title}</h2>
                    <p className="text-foreground/60 leading-relaxed">{industry.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {industry.solutions.map((solution, i) => (
                    <motion.div
                      key={solution}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="text-sm text-foreground/60 bg-background/50 px-3 py-2 rounded-lg"
                    >
                      {solution}
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border">
                  {[
                    { val: industry.stats.projects, label: "Projects" },
                    { val: industry.stats.clients, label: "Clients" },
                    { val: industry.stats.years, label: "Years" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="font-display font-bold text-foreground text-xl">{s.val}</div>
                      <div className="text-xs text-foreground/50">{s.label}</div>
                    </div>
                  ))}
                  <Button asChild size="sm" variant="outline" className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background">
                    <Link to="/contact">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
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
            <h2 className="section-title mb-6">Don't See Your Industry?</h2>
            <p className="section-subtitle mx-auto mb-10">
              We work with businesses across all sectors. Let's discuss how we can
              apply our expertise to your unique challenges.
            </p>
            <Button asChild className="btn-hero">
              <Link to="/contact">
                Contact Our Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Industries;
