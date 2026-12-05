import { useTheme } from "@/components/ui/ThemeProvider";
import logoDark from "@/assets/slythz-logo.png";
import logoWhite from "@/assets/slythz-logo-white.png";

/**
 * Returns the appropriate logo based on the current theme.
 * Dark theme → white logo, Light theme → dark logo.
 */
export const useThemedLogo = () => {
  const { theme } = useTheme();
  return theme === "dark" ? logoWhite : logoDark;
};
