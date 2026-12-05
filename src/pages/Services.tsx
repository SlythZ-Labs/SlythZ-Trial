import { Link } from "react-router-dom";
import {
  Brain, Globe, Smartphone, Cloud, BarChart3, Shield, Database, Cpu, ArrowRight, CheckCircle2, Microscope, Atom,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";

const services = [
  { id: "ai-ml", icon: Brain, title: "AI & Machine Learning", description: "Transform your business with intelligent automation and predictive analytics.", details: ["Custom AI Model Development", "Natural Language Processing", "Computer Vision Solutions", "Predictive Analytics", "Chatbots & Virtual Assistants", "Recommendation Systems"] },
  { id: "web-dev", icon: Globe, title: "Web Development", description: "Build scalable, high-performance web applications with modern technologies.", details: ["React & Next.js Development", "Progressive Web Apps (PWA)", "E-commerce Platforms", "Content Management Systems", "API Development & Integration", "Performance Optimization"] },
  { id: "mobile-dev", icon: Smartphone, title: "Mobile Development", description: "Create native and cross-platform mobile experiences that users love.", details: ["iOS & Android Native Apps", "React Native Development", "Flutter Applications", "Mobile Backend Services", "App Store Optimization", "Push Notifications & Analytics"] },
  { id: "cloud", icon: Cloud, title: "Cloud Solutions", description: "Migrate, optimize, and scale your infrastructure with cloud expertise.", details: ["AWS, Azure & GCP Services", "Cloud Migration Strategy", "Serverless Architecture", "DevOps & CI/CD Pipelines", "Infrastructure as Code", "Cost Optimization"] },
  { id: "analytics", icon: BarChart3, title: "Data Analytics", description: "Turn raw data into actionable insights with advanced analytics.", details: ["Business Intelligence Dashboards", "Data Warehousing", "Real-time Analytics", "ETL Pipelines", "Data Visualization", "Custom Reporting Solutions"] },
  { id: "security", icon: Shield, title: "Cybersecurity", description: "Protect your digital assets with comprehensive security solutions.", details: ["Security Audits & Assessments", "Penetration Testing", "Compliance Solutions (GDPR, HIPAA)", "Identity & Access Management", "Security Monitoring", "Incident Response"] },
  { id: "erp", icon: Database, title: "ERP & CRM Solutions", description: "Streamline operations with custom enterprise resource planning systems.", details: ["Custom ERP Development", "Salesforce Integration", "SAP Implementation", "Odoo Customization", "Process Automation", "Legacy System Migration"] },
  { id: "blockchain", icon: Cpu, title: "Blockchain Development", description: "Build decentralized applications and smart contract solutions.", details: ["Smart Contract Development", "DeFi Applications", "NFT Marketplaces", "Supply Chain Solutions", "Cryptocurrency Wallets", "Blockchain Consulting"] },
  { id: "rnd", icon: Microscope, title: "R&D Solutions", description: "Accelerate innovation with research partnerships, from concept validation to breakthrough prototyping.", details: ["Technology Feasibility Studies", "Proof of Concept Development", "Research Paper Implementation", "Innovation Lab Setup", "Patent Strategy & Filing", "Academic-Industry Collaboration"] },
  { id: "quantum", icon: Atom, title: "Quantum Technology", description: "Pioneer the next frontier with quantum computing, cryptography, and simulation solutions.", details: ["Quantum Algorithm Development", "Quantum-Safe Cryptography", "Quantum Machine Learning", "Quantum Simulation & Modeling", "Hybrid Classical-Quantum Systems", "Quantum Error Correction"] },
];

const Services = () => {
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
              Our Services
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title mb-6"
            >
              Technology Solutions That{" "}
              <span className="gradient-text text-glow">Drive Growth</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-subtitle"
            >
              From AI-powered automation to cloud infrastructure, we deliver
              end-to-end technology solutions tailored to your business needs.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`grid md:grid-cols-2 gap-12 items-center`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <motion.div
                    className="icon-container mb-6"
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <service.icon size={32} />
                  </motion.div>
                  <h2 className="font-display text-3xl font-bold mb-4">{service.title}</h2>
                  <p className="text-foreground/60 text-lg mb-6 leading-relaxed">{service.description}</p>
                  <Button asChild className="btn-hero">
                    <Link to="/contact">
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className={`glass-card ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <h3 className="font-display font-semibold text-lg mb-4">What We Offer</h3>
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
            ))}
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
