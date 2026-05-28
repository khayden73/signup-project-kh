import { SunIcon, MoonIcon } from "@primer/octicons-react";
import { useTheme } from "@/components/Theme/useTheme.ts";
import styles from "./ThemeToggle.module.css";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className={styles.themeToggle}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

export { ThemeToggle };
