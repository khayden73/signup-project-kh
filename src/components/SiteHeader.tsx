import { ThemeToggle } from "@/components/Theme/ThemeToggle.tsx";
import styles from "./SiteHeader.module.css";

function SiteHeader() {
  return (
    <header className={styles.siteHeader}>
      <h1>Hello World</h1>
      <ThemeToggle />
    </header>
  );
}

export { SiteHeader };
