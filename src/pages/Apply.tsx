import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Send,
  CheckCircle2,
  FileText,
  Link2,
  ArrowLeft,
  User,
  Mail,
  Phone,
  Linkedin,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";
// Firestore (and Analytics/Auth with it) is only needed once the form is sent, so it loads then.
const submitApplication = async (...args: Parameters<typeof import("@/lib/submissions").submitApplication>) =>
  (await import("@/lib/submissions")).submitApplication(...args);
import { isValidEmail, isValidHttpUrl } from "@/lib/validators";

const Apply = () => {
  const [searchParams] = useSearchParams();
  const positionFromUrl = searchParams.get("position") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    position: positionFromUrl,
    resumeUrl: "",
    coverLetter: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [resumeError, setResumeError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.target.name === "resumeUrl") setResumeError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Honeypot: real visitors never see or fill this field.
    if (formData.website) {
      setIsSubmitted(true);
      return;
    }

    if (!isValidEmail(formData.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (!isValidHttpUrl(formData.resumeUrl)) {
      setResumeError("Please paste a valid link (starting with https://) to your CV.");
      return;
    }
    if (formData.linkedin && !isValidHttpUrl(formData.linkedin)) {
      setFormError("Please enter a valid LinkedIn URL (starting with https://) or leave it empty.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitApplication({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        roleApplied: formData.position || "General Application",
        resumeUrl: formData.resumeUrl,
        linkedinUrl: formData.linkedin || undefined,
        coverLetter: formData.coverLetter || undefined,
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Application error:", error);
      setFormError(
        "We couldn't send your application. Please try again, or email us directly at slythz@outlook.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSubmitted) {
    return (
      <>
        <section className="pt-32 pb-20 min-h-[80vh] flex items-center">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              className="max-w-xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-foreground/10 flex items-center justify-center"
              >
                <CheckCircle2 className="w-12 h-12 text-foreground" />
              </motion.div>
              <h1 className="font-display text-4xl font-bold mb-4">
                Application Submitted!
              </h1>
              <p className="text-foreground/60 text-lg mb-3">
                Thank you for applying
                {formData.position ? ` for ${formData.position}` : ""}.
              </p>
              <p className="text-foreground/50 mb-10">
                Our team will review your application and get back to you within
                5–7 business days.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild className="btn-hero">
                  <Link to="/">Go Home</Link>
                </Button>
                <Button asChild variant="outline" className="btn-hero-outline">
                  <Link to="/careers">View More Openings</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 relative overflow-hidden">

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 text-foreground/50 hover:text-foreground transition-colors mb-6 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Careers
            </Link>
          </motion.div>

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-foreground/70 font-semibold uppercase tracking-wider text-sm mb-4 block"
            >
              Apply Now
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title mb-6"
            >
              Join the{" "}
              <span className="gradient-text text-glow">SlythZ Team</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-subtitle"
            >
              {positionFromUrl
                ? `You're applying for: ${positionFromUrl}`
                : "Fill out the form below and upload your CV to apply."}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Form Column */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <User size={20} />
                    Personal Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        autoComplete="name"
                        maxLength={120}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium mb-2"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium mb-2"
                      >
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={40}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+880 1XXX-XXXXXX"
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="linkedin"
                        className="block text-sm font-medium mb-2"
                      >
                        LinkedIn Profile
                      </label>
                      <Input
                        id="linkedin"
                        name="linkedin"
                        type="url"
                        maxLength={2000}
                        value={formData.linkedin}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/your-name"
                        className="bg-card border-border"
                      />
                    </div>
                  </div>
                </div>

                {/* Position */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <Briefcase size={20} />
                    Position
                  </h2>
                  <div>
                    <label
                      htmlFor="position"
                      className="block text-sm font-medium mb-2"
                    >
                      Position Applying For *
                    </label>
                    <Input
                      id="position"
                      name="position"
                      maxLength={200}
                      value={formData.position}
                      onChange={handleChange}
                      placeholder="e.g. Senior Full-Stack Developer"
                      required
                      className="bg-card border-border"
                    />
                  </div>
                </div>

                {/* CV link */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <FileText size={20} />
                    Resume / CV *
                  </h2>
                  <label
                    htmlFor="resumeUrl"
                    className="block text-sm font-medium mb-2"
                  >
                    Link to your CV *
                  </label>
                  <div className="relative">
                    <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
                    <Input
                      id="resumeUrl"
                      name="resumeUrl"
                      type="url"
                      inputMode="url"
                      value={formData.resumeUrl}
                      onChange={handleChange}
                      placeholder="https://drive.google.com/…"
                      maxLength={2000}
                      required
                      className="bg-card border-border pl-9"
                    />
                  </div>
                  <p className="text-foreground/40 text-sm mt-2">
                    Upload your CV (PDF or Word) to Google Drive, Dropbox or
                    OneDrive, set sharing to “anyone with the link can view”,
                    and paste the link here.
                  </p>
                  {resumeError && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-2"
                      role="alert"
                    >
                      {resumeError}
                    </motion.p>
                  )}
                </div>

                {/* Cover Letter */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <Mail size={20} />
                    Cover Letter
                  </h2>
                  <Textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    placeholder="Tell us why you'd be a great fit for this role... (optional)"
                    rows={6}
                    maxLength={5000}
                    className="bg-card border-border"
                  />
                </div>

                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
                </div>

                {formError && (
                  <p className="text-red-500 text-sm" role="alert">
                    {formError}
                  </p>
                )}

                {/* Submit Button */}
                <motion.div>
                  <Button
                    type="submit"
                    className="btn-hero w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Submitting...
                      </span>
                    ) : (
                      <>
                        Submit Application
                        <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-6"
            >
              {/* Tips Card */}
              <div className="glass-card animated-border">
                <h3 className="font-display font-bold text-lg mb-4">
                  Application Tips
                </h3>
                <ul className="space-y-3">
                  {[
                    "Keep your CV concise (1–2 pages)",
                    "Highlight relevant experience",
                    "Include links to your portfolio or GitHub",
                    "Tailor your cover letter to the role",
                    "Double-check your contact details",
                  ].map((tip, i) => (
                    <motion.li
                      key={tip}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                    >
                      <CheckCircle2 className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/60 text-sm">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* What Happens Next */}
              <div className="glass-card animated-border">
                <h3 className="font-display font-bold text-lg mb-4">
                  What Happens Next?
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Application Review",
                      desc: "Our team reviews your application within 5–7 days.",
                    },
                    {
                      step: "2",
                      title: "Initial Screen",
                      desc: "A brief call to discuss your background and interests.",
                    },
                    {
                      step: "3",
                      title: "Technical Interview",
                      desc: "A deep-dive into your skills with the team.",
                    },
                    {
                      step: "4",
                      title: "Offer",
                      desc: "If it's a match, we'll extend an offer!",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.08 }}
                    >
                      <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{item.title}</p>
                        <p className="text-foreground/50 text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Contact Card */}
              <div className="glass-card animated-border">
                <h3 className="font-display font-bold text-lg mb-3">
                  Questions?
                </h3>
                <p className="text-foreground/60 text-sm mb-4">
                  Reach out to our HR team for any questions about the
                  application process.
                </p>
                <div className="space-y-2">
                  <a
                    href="mailto:slythz@outlook.com"
                    className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <Mail size={16} />
                    slythz@outlook.com
                  </a>
                  <a
                    href="tel:+8801405314238"
                    className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <Phone size={16} />
                    +8801405314238
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Motto */}
      <LogoMottoSection />
    </>
  );
};

export default Apply;
