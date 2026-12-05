import { Link, LinkProps, useLocation } from "react-router-dom";
import type { MouseEvent } from "react";

/**
 * A router link that also scrolls smoothly when the target is a section of the
 * page we are already on ("/#about" while on "/"). Every other case is a normal
 * navigation; PageTransition scrolls to the hash once the new page is mounted.
 */
const SectionLink = ({
  to,
  onClick,
  scrollDelay = 0,
  ...rest
}: Omit<LinkProps, "to"> & { to: string; scrollDelay?: number }) => {
  const { pathname } = useLocation();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const onHome = pathname === "/" && (to === "/" || to.startsWith("/#"));
    if (!onHome || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

    e.preventDefault();
    const id = to.slice(2);
    const go = () => {
      const el = id ? document.getElementById(id) : null;
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      // keep the router's history state intact while updating the visible URL
      window.history.replaceState(window.history.state, "", id ? `#${id}` : "/");
    };
    // the mobile menu collapses first: a layout change mid-scroll cancels a smooth scroll
    if (scrollDelay > 0) window.setTimeout(go, scrollDelay);
    else go();
  };

  return <Link to={to} onClick={handleClick} {...rest} />;
};

export default SectionLink;
