import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";
import styles from "./Header.module.css";
import { ThemeToggle } from "@/components/Theme/ThemeToggle.tsx";

function Header() {
  const {
    state: { title, description },
  } = useSignUpSheet();
  return (
    <header className={styles.signupSheetHeader}>
      <section className={styles.details}>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
      <section className={styles.toggleWrapper}>
        <ThemeToggle />
      </section>
    </header>
  );
}

export { Header };
