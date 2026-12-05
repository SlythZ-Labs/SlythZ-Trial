import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/ui/ThemeProvider";

/** Shows the mode you would switch TO (a sun while dark, a moon while light). */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const toLight = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
      aria-label={toLight ? "Switch to light mode" : "Switch to dark mode"}
      title={toLight ? "Light mode" : "Dark mode"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={toLight ? "sun" : "moon"}
          initial={{ rotate: toLight ? 90 : -90, scale: 0, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: toLight ? -90 : 90, scale: 0, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="flex"
        >
          {toLight ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;
