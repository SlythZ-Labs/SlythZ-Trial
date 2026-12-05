import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionLink from "@/components/layout/SectionLink";
import Reveal from "@/components/home/Reveal";
import { isValidEmail } from "@/lib/validators";

const explore = [
  { name: "Capabilities", to: "/#expertise" },
  { name: "Solutions", to: "/#works" },
  { name: "Services", to: "/services" },
  { name: "Industries", to: "/industries" },
  { name: "About", to: "/about" },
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

  // 44px tall on touch screens, tighter with a mouse
  const linkCls = "inline-flex min-h-[44px] items-center text-foreground/80 transition-colors hover:text-foreground lg:min-h-0 lg:py-1 [@media(pointer:coarse)]:min-h-[44px]";
  const headCls = "mb-3 text-xs uppercase tracking-widest text-muted-foreground lg:mb-4";

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background pt-16 lg:pt-20">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          <div>
            <p className="max-w-xs font-serif text-3xl italic leading-tight text-foreground/90">Know and Visualize the Future.</p>
            <Link
              to="/contact"
              className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-all duration-300 hover:scale-105 hover:bg-foreground/85"
            >
              Start a Project
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-2 lg:grid-cols-2">
            <nav aria-label="Footer">
              <h3 className={headCls} style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", fontWeight: 500, letterSpacing: "0.1em" }}>
                Navigate
              </h3>
              <ul>
                {explore.map((l) => (
                  <li key={l.name}>
                    <SectionLink to={l.to} className={linkCls}>
                      {l.name}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className={headCls} style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", fontWeight: 500, letterSpacing: "0.1em" }}>
                Follow
              </h3>
              <ul>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-span-full lg:col-span-1">
            <h3 className={headCls} style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", fontWeight: 500, letterSpacing: "0.1em" }}>
              Contact
            </h3>
            <ul className="text-sm text-foreground/80">
              <li>
                <a href="mailto:slythz@outlook.com" className="inline-flex min-h-[44px] items-center transition-colors hover:text-foreground lg:min-h-0 lg:py-1 [@media(pointer:coarse)]:min-h-[44px]">
                  slythz@outlook.com
                </a>
              </li>
              <li>
                <a href="tel:+8801405314238" className="inline-flex min-h-[44px] items-center transition-colors hover:text-foreground lg:min-h-0 lg:py-1 [@media(pointer:coarse)]:min-h-[44px]">
                  +8801405314238
                </a>
              </li>
              <li className="py-2 text-muted-foreground">USA • Australia • Bangladesh</li>
            </ul>

            <form onSubmit={handleSubscribe} noValidate className="mt-6 max-w-sm">
              <label htmlFor="newsletter-email" className="text-xs uppercase tracking-widest text-muted-foreground">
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
                  className="h-11 min-w-0 flex-1 rounded-full border border-foreground/20 bg-foreground/5 px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/50"
                />
                <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={newsWebsite} onChange={(e) => setNewsWebsite(e.target.value)} />
                </div>
                <button
                  type="submit"
                  disabled={newsState === "sending"}
                  aria-label="Subscribe"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform hover:scale-105 disabled:opacity-60"
                >
                  <ArrowUpRight size={16} />
                </button>
              </div>
              <p role="status" aria-live="polite" className={`mt-2 min-h-[1.25rem] text-sm ${newsState === "error" || newsState === "invalid" ? "text-red-400" : "text-foreground/80"}`}>
                {newsMessage[newsState]}
              </p>
            </form>
          </div>
        </div>

        {/* the very large, barely visible wordmark; it brightens a little as it scrolls into view */}
        <Reveal className="wordmark-wrap mt-16 lg:mt-20">
          <p
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden whitespace-nowrap font-bold leading-[0.8] tracking-tighter text-foreground/10 text-[17vw] lg:text-[12.5vw]"
            style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", fontWeight: 700 }}
          >
            SLYTHZ.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} SlythZ Labs. All rights reserved.</p>
          <div className="flex gap-2">
            <Link to="/privacy" className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-foreground sm:min-h-0 sm:py-1 [@media(pointer:coarse)]:min-h-[44px]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="inline-flex min-h-[44px] items-center px-2 transition-colors hover:text-foreground sm:min-h-0 sm:py-1 [@media(pointer:coarse)]:min-h-[44px]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
