import { SignUpSheet } from "@/components/SignupSheet/SignUpSheet.tsx";
import styles from "./SiteContent.module.css";
import data from "@/data/signup-sheet.json";
import { currentUser } from "@/components/User/User.ts";

function SiteContent() {
  return (
    <main className={styles.siteContent}>
      <SignUpSheet data={data} currentUser={currentUser}>
        <SignUpSheet.Header />
        {data.slotGroups.map((group) => (
          <SignUpSheet.SlotGroup key={group.id} groupId={group.id} />
        ))}
      </SignUpSheet>
    </main>
  );
}

export { SiteContent };
