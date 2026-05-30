import type { SlotGroupData } from "@/types.ts";
import { Slot } from "@/components/SignupSheet/Slot/Slot.tsx";
import styles from "./SlotGroup.module.css";
import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";

interface SlotGroupProps {
  groupId: SlotGroupData["id"];
}

function SlotGroup({ groupId }: SlotGroupProps) {
  const { getGroup } = useSignUpSheet();
  const group = getGroup(groupId);
  return (
    <section className={styles.slotGroupContainer}>
      <h2>{group?.label}</h2>
      {group?.slots.map((slot) => (
        <Slot key={slot.id} slotId={slot.id} groupId={groupId} />
      ))}
    </section>
  );
}

export { SlotGroup };
