import { SignUpSheet } from "@/components/SignupSheet/SignUpSheet.tsx";
import styles from "./SiteContent.module.css";
import data from "@/data/signup-sheet.json";

function SiteContent() {
  return (
    <main className={styles.siteContent}>
      <SignUpSheet data={data} currentUser={"Luke S."}>
        <SignUpSheet.SlotGroup>
          <SignUpSheet.Slot>
            <p>inside slot</p>
          </SignUpSheet.Slot>
        </SignUpSheet.SlotGroup>
      </SignUpSheet>
    </main>
  );
}

export { SiteContent };
