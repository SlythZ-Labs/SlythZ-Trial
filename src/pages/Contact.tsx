import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";
// Firestore (and Analytics/Auth with it) is only needed once the form is sent, so it loads then.
const submitContactMessage = async (...args: Parameters<typeof import("@/lib/submissions").submitContactMessage>) =>
  (await import("@/lib/submissions")).submitContactMessage(...args);
import { isValidEmail } from "@/lib/validators";

const offices = [
  { city: "Dhaka", country: "Bangladesh", address: "98, Sukrabad, Dhanmondi Dhaka 1207", phone: "+880 1405-314238", email: "slythz@outlook.com" },
  { city: "Darwin", country: "Australia", address: "Rapid Creek, Northern Territory 0810", phone: "+61 456 733 897", email: "au@slythz.com" },
];

const SERVICE_LABELS: Record<string, string> = {
  "ai-ml": "AI & Machine Learning",
  web: "Web Development",
  mobile: "Mobile Development",
  cloud: "Cloud Solutions",
  analytics: "Data Analytics",
  security: "Cybersecurity",
  rnd: "R&D Solutions",
  quantum: "Quantum Technology",
  other: "Other",
};

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", company: "", phone: "", service: "", message: "", website: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: real visitors never see or fill this field.
    if (formData.website) {
      toast({ title: "Message Sent! ✓", description: "We'll get back to you within 24 hours." });
      return;
    }

    if (!isValidEmail(formData.email)) {
      toast({ title: "Check your email", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    try {
      const serviceLabel = SERVICE_LABELS[formData.service];
      await submitContactMessage({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        company: formData.company || undefined,
        subject: serviceLabel
          ? `Service Inquiry: ${serviceLabel}`
          : (formData.company ? `Inquiry from ${formData.company}` : "New Contact Form Message"),
        message: formData.message,
      });

      toast({ title: "Message Sent! ✓", description: "We'll get back to you within 24 hours." });
      setFormData({ name: "", email: "", company: "", phone: "", service: "", message: "", website: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      toast({
        title: "Message not sent",
        description: "Something went wrong. Please try again, or email us at slythz@outlook.com.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.span initial={{ opacity: 1, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="text-foreground/70 font-semibold uppercase tracking-wider text-sm mb-4 block">Contact Us</motion.span>
            <motion.h1 initial={{ opacity: 1, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="section-title mb-6">
              Let's Build the <span className="gradient-text text-glow">Future Together</span>
            </motion.h1>
            <motion.p initial={{ opacity: 1, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="section-subtitle">
              Ready to transform your business? Get in touch with our team of experts for a free consultation.
            </motion.p>
          </div>
        </div>
      </section>


      {/* Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="font-display text-2xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name *</label>
                    <Input id="name" name="name" autoComplete="name" maxLength={120} value={formData.name} onChange={handleChange} placeholder="Your full name" required className="bg-card border-border" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address *</label>
                    <Input id="email" name="email" type="email" autoComplete="email" maxLength={254} value={formData.email} onChange={handleChange} placeholder="you@company.com" required className="bg-card border-border" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">Company Name</label>
                    <Input id="company" name="company" autoComplete="organization" maxLength={160} value={formData.company} onChange={handleChange} placeholder="Your company (optional)" className="bg-card border-border" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={formData.phone} onChange={handleChange} placeholder="+880 1XXX-XXXXXX (optional)" className="bg-card border-border" />
                  </div>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">Service Interested In</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} className="w-full min-h-[44px] h-10 px-3 rounded-lg bg-card border border-border text-foreground text-base">
                    <option value="">Select a service</option>
                    <option value="ai-ml">AI & Machine Learning</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="cloud">Cloud Solutions</option>
                    <option value="analytics">Data Analytics</option>
                    <option value="security">Cybersecurity</option>
                    <option value="rnd">R&D Solutions</option>
                    <option value="quantum">Quantum Technology</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message *</label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your project..." rows={6} maxLength={5000} required className="bg-card border-border" />
                </div>
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
                </div>
                <motion.div>
                  <Button type="submit" className="btn-hero w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : (<>Send Message<Send className="ml-2 h-5 w-5" /></>)}
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}>
              <h2 className="font-display text-2xl font-bold mb-6">Get in Touch</h2>
              <div className="glass-card mb-8">
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: "Email Us", value: "slythz@outlook.com", href: "mailto:slythz@outlook.com" },
                    { icon: Phone, label: "Call Us", value: "+8801405314238", href: "tel:+8801405314238" },
                    { icon: Clock, label: "Business Hours", value: "24/7 Global Support", href: "" },
                  ].map((item, i) => (
                    <motion.div key={item.label} className="flex items-center gap-4" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                      <div className="icon-container w-12 h-12"><item.icon size={20} /></div>
                      <div>
                        <p className="text-sm text-foreground/50">{item.label}</p>
                        {item.href ? <a href={item.href} className="font-semibold hover:text-foreground/70 transition-colors">{item.value}</a> : <p className="font-semibold">{item.value}</p>}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <h3 className="font-display text-xl font-bold mb-4">Our Global Offices</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {offices.map((office, i) => (
                  <motion.div key={office.city} className="p-4 bg-card border border-border rounded-xl hover:border-foreground/20 transition-colors" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                    <h4 className="font-display font-semibold mb-1">{office.city}</h4>
                    <p className="text-foreground/50 text-sm mb-2">{office.country}</p>
                    <p className="text-foreground/50 text-sm mb-1">{office.address}</p>
                    <p className="text-foreground/50 text-sm">{office.phone}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div className="mt-8 p-6 bg-foreground/5 border border-foreground/10 rounded-xl" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                <h3 className="font-display font-bold mb-4">Why Partner With Us?</h3>
                <ul className="space-y-3">
                  {["Free initial consultation", "Dedicated project manager", "Transparent pricing", "24/7 support & maintenance", "Agile development methodology"].map((item, i) => (
                    <motion.li key={item} className="flex items-center gap-3" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}>
                      <CheckCircle2 className="h-5 w-5 text-foreground" />
                      <span className="text-foreground/60">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Motto */}
      <LogoMottoSection />
    </>
  );
};

export default Contact;
