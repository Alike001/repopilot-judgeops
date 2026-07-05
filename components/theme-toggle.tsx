"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      aria-label="Toggle theme"
      className="focus-ring inline-grid size-10 place-items-center rounded-md border border-border bg-card text-foreground transition hover:border-accent/60 hover:bg-muted"
      type="button"
      onClick={toggleTheme}
    >
      <Icon className="size-4" />
    </button>
  );
}
