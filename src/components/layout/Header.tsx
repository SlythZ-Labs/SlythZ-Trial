import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import SectionLink from "@/components/layout/SectionLink";
import logoWhite from "@/assets/slythz-logo-white.png";

const navLinks = [
  { name: "Capabilities", to: "/#expertise" },
  { name: "Solutions", to: "/#works" },
  { name: "Services", to: "/services" },
  { name: "Industries", to: "/industries" },
  { name: "Careers", to: "/careers" },
  { name: "Contact", to: "/contact" },
];

/**
 * Fixed top bar. At the top of the page it is transparent and roomy; after 50px of
 * scroll it tightens and takes a blurred dark background with a hairline underneath.
 */
const Header = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen ? "border-b border-white/5 bg-[#050505]/80 py-3 backdrop-blur-md md:py-4" : "bg-transparent py-5 md:py-8 [@media(max-height:540px)]:py-3"
      }`}
    >
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-6" aria-label="Main">
        <SectionLink to="/" className="flex items-center gap-2.5 font-serif text-2xl font-bold tracking-tighter" aria-label="SlythZ Labs home">
          <img src={logoWhite} alt="" className="h-7 w-auto" width={28} height={28} />
          SlythZ Labs.
        </SectionLink>

        <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navLinks.map((l) => (
            <SectionLink
              key={l.name}
              to={l.to}
              aria-current={pathname === l.to ? "page" : undefined}
              className="nav-link text-sm text-gray-400 transition-colors duration-300 hover:text-white aria-[current=page]:text-white"
            >
              {l.name}
            </SectionLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden min-h-[44px] items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-gray-100 sm:inline-flex"
          >
            Start a Project
          </Link>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center text-white lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* reading progress, a 2px orange line along the bar's lower edge */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#FF4500]"
        style={{ scaleX: scrollYProgress, opacity: scrolled ? 1 : 0 }}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto flex max-w-[1280px] flex-col px-6 pb-6 pt-2">
              {navLinks.map((l) => (
                <SectionLink key={l.name} to={l.to} scrollDelay={340} onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-4 font-serif text-2xl text-white/90">
                  {l.name}
                </SectionLink>
              ))}
              <Link to="/contact" className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-white text-sm font-medium text-black">
                Start a Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
