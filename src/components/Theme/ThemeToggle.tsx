import { SunIcon, MoonIcon } from "@primer/octicons-react";
import { useTheme } from "@/components/Theme/useTheme.ts";
import { Button } from "@/components/ui/Button.tsx";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button.Icon onClick={toggleTheme} ariaLabel="Toggle theme">
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </Button.Icon>
  );
}

export { ThemeToggle };
