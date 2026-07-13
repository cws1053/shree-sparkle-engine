import { useTheme } from "@/lib/theme";
import { motion } from "motion/react";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={`relative grid place-items-center rounded-full border border-gold/40 text-gold transition hover:bg-gold/10 ${
        compact ? "h-9 w-9" : "h-10 w-10"
      }`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="text-base"
      >
        {theme === "dark" ? "☀" : "☾"}
      </motion.span>
    </button>
  );
}
