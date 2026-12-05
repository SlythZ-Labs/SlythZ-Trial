import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionLink from "@/components/layout/SectionLink";
import { isValidEmail } from "@/lib/validators";

const explore = [
  { name: "Capabilities", to: "/#expertise" },
  { name: "Solutions", to: "/#works" },
  { name: "Services", to: "/services" },
  { name: "Industries", to: "/industries" },
  { name: "Careers", to: "/careers" },
  { name: "Contact", to: "/contact" },
];

const socials = [
  { label: "X (Twitter)", href: "https://x.com/slythzlabs" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61574437486274" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/slythzlabs" },
  { label: "GitHub", href: "https://github.com/SlythZ-Labs" },
];

type NewsState = "idle" | "sending" | "done" | "already" | "error" | "invalid";

/**
 * A very large, barely visible wordmark on the left, a column of links on the right,
 * a hairline above. Contact details and the newsletter form keep working as before.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const [newsEmail, setNewsEmail] = useState("");
  const [newsWebsite, setNewsWebsite] = useState(""); // honeypot
  const [newsState, setNewsState] = useState<NewsState>("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newsWebsite) {
      setNewsState("done");
      return;
    }
    if (!isValidEmail(newsEmail)) {
      setNewsState("invalid");
      return;
    }
    setNewsState("sending");
    try {
      // Loaded on demand so Firebase is not part of the initial page load.
      const { subscribeToNewsletter } = await import("@/lib/submissions");
      const result = await subscribeToNewsletter(newsEmail);
      setNewsState(result === "already" ? "already" : "done");
      setNewsEmail("");
    } catch (err) {
      console.error("Newsletter error:", err);
      setNewsState("error");
    }
  };

  const newsMessage: Record<NewsState, string> = {
    idle: "",
    sending: "",
    invalid: "Please enter a valid email address.",
    error: "Couldn't subscribe right now. Please try again later.",
    done: "Thanks! You're subscribed.",
    already: "You're already subscribed. Thanks!",
  };

  const linkCls = "text-gray-400 transition-colors hover:text-white";

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-[#050505] py-20">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div className="w-full md:w-auto">
            <p className="mb-6 max-w-xs font-serif text-2xl italic text-white/80">Know and Visualize the Future.</p>
            <h2 className="pointer-events-none select-none font-bold leading-[0.8] tracking-tighter text-white/10 text-[16vw] md:text-[10vw]" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", fontWeight: 700 }} aria-hidden="true">
              SLYTHZ.
            </h2>
          </div>

          <div className="flex w-full flex-col gap-8 md:w-auto md:text-right">
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 md:flex md:flex-col md:gap-4">
              {explore.map((l) => (
                <SectionLink key={l.name} to={l.to} className={linkCls}>
                  {l.name}
                </SectionLink>
              ))}
            </nav>

            <div className="flex flex-col gap-3 text-gray-400">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  {s.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <a href="mailto:slythz@outlook.com" className="transition-colors hover:text-white">
                slythz@outlook.com
              </a>
              <a href="tel:+8801405314238" className="transition-colors hover:text-white">
                +8801405314238
              </a>
              <span>USA • Australia • Bangladesh</span>
            </div>

            <form onSubmit={handleSubscribe} noValidate className="md:ml-auto md:w-72">
              <label htmlFor="newsletter-email" className="text-xs uppercase tracking-widest text-gray-500">
                Get occasional updates
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  value={newsEmail}
                  onChange={(e) => {
                    setNewsEmail(e.target.value);
                    if (newsState !== "sending") setNewsState("idle");
                  }}
                  placeholder="Email address"
                  className="h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white outline-none transition-colors placeholder:text-gray-500 focus:border-white/50"
                />
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={newsWebsite} onChange={(e) => setNewsWebsite(e.target.value)} />
                </div>
                <button
                  type="submit"
                  disabled={newsState === "sending"}
                  aria-label="Subscribe"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition-transform hover:scale-105 disabled:opacity-60"
                >
                  <ArrowUpRight size={16} />
                </button>
              </div>
              <p role="status" aria-live="polite" className={`mt-2 min-h-[1.25rem] text-sm ${newsState === "error" || newsState === "invalid" ? "text-red-400" : "text-gray-400"}`}>
                {newsMessage[newsState]}
              </p>
            </form>

            <div className="flex flex-col gap-1 text-sm text-gray-500 md:items-end">
              <div className="flex gap-5">
                <Link to="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </div>
              <p className="text-gray-500">© {currentYear} SlythZ Labs. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
