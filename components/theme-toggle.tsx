"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
      className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--accent)] shadow-[var(--shadow)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
    >
      <Sun className="theme-sun absolute h-4 w-4" aria-hidden="true" />
      <Moon className="theme-moon absolute h-4 w-4" aria-hidden="true" />
    </button>
  );
}
